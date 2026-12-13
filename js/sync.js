/* =========================================================================
   Firebase Cloud Storage & Real-time Sync + локальна база (IndexedDB)
   -------------------------------------------------------------------------
   Підключається як звичайний класичний скрипт (defer), а модулі Firebase
   завантажуються динамічно через import(). Це дозволяє відкривати
   index.html напряму з диска (file://), де <script type="module" src="...">
   браузер блокує через CORS.
   ========================================================================= */
(async () => {
    'use strict';

    let initializeApp;
    let getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged;
    let getFirestore, doc, getDoc, setDoc, deleteDoc, collection, onSnapshot;

    try {
        const [firebaseApp, firebaseAuth, firebaseFirestore] = await Promise.all([
            import("https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js"),
            import("https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js"),
            import("https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js")
        ]);
        ({ initializeApp } = firebaseApp);
        ({ getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } = firebaseAuth);
        ({ getFirestore, doc, getDoc, setDoc, deleteDoc, collection, onSnapshot } = firebaseFirestore);
    } catch (err) {
        // Немає доступу до CDN — платформа працює лише з локальною базою.
        console.warn('Firebase недоступний, використовується локальна база даних:', err);
    }

        let db = null;
        let auth = null;
        let cloudReady = false;
        let activeStudentUnsubscribe = null;

        window.allStudentsCache = [];
        window.allColleaguesCache = [];
        window.allClassesMetaCache = [];

        const appId = typeof __app_id !== 'undefined' ? __app_id : 'creative-coding-ua';

        // Synchronous preload from localStorage mirror so data is available ASAP.
        try {
            window.allStudentsCache = JSON.parse(localStorage.getItem('fallback_students_cache') || '[]');
            window.allColleaguesCache = JSON.parse(localStorage.getItem('fallback_colleagues_cache') || '[]');
            window.allClassesMetaCache = JSON.parse(localStorage.getItem('fallback_classes_cache') || '[]');
        } catch (e) {
            window.allStudentsCache = [];
            window.allColleaguesCache = [];
            window.allClassesMetaCache = [];
        }

        function normalizeCode(raw) {
            return (raw || '').trim().toUpperCase();
        }

        function setSyncIndicator(state) {
            const dot = document.getElementById('cloud-sync-dot');
            const syncLabel = document.getElementById('student-last-sync');
            if (!dot) return;
            dot.classList.remove('bg-slate-300', 'bg-amber-400', 'bg-emerald-500', 'bg-rose-500', 'bg-sky-500');
            if (state === 'online') {
                dot.classList.add('bg-emerald-500');
                dot.title = 'Хмарна синхронізація: активна';
                if (syncLabel && (syncLabel.innerText === 'Очікування...' || syncLabel.innerText === 'Локальна БД')) syncLabel.innerText = 'Хмара активна';
            } else if (state === 'local') {
                dot.classList.add('bg-sky-500');
                dot.title = 'Локальна база даних (IndexedDB): активна';
                if (syncLabel) syncLabel.innerText = 'Локальна БД';
            } else if (state === 'syncing') {
                dot.classList.add('bg-amber-400');
                dot.title = 'Синхронізація...';
            } else if (state === 'error') {
                dot.classList.add('bg-rose-500');
                dot.title = 'Помилка синхронізації';
            } else {
                dot.classList.add('bg-slate-300');
                dot.title = 'Статус синхронізації';
            }
        }

        // ================================================================
        // LOCAL DATABASE (IndexedDB) - primary persistent storage
        // Stores: students, teachers, classes. Works offline/file://.
        // localStorage is kept as a mirror/backup for compatibility.
        // ================================================================
        const LOCAL_DB_NAME = 'creative_coding_platform_db';
        const LOCAL_DB_VERSION = 1;
        let localDbPromise = null;

        function openLocalDb() {
            if (localDbPromise) return localDbPromise;
            localDbPromise = new Promise((resolve) => {
                if (!('indexedDB' in window)) {
                    resolve(null);
                    return;
                }
                try {
                    const req = indexedDB.open(LOCAL_DB_NAME, LOCAL_DB_VERSION);
                    req.onupgradeneeded = (e) => {
                        const dbx = e.target.result;
                        if (!dbx.objectStoreNames.contains('students')) {
                            dbx.createObjectStore('students', { keyPath: 'studentId' });
                        }
                        if (!dbx.objectStoreNames.contains('teachers')) {
                            dbx.createObjectStore('teachers', { keyPath: 'teacherCode' });
                        }
                        if (!dbx.objectStoreNames.contains('classes')) {
                            dbx.createObjectStore('classes', { keyPath: 'name' });
                        }
                    };
                    req.onsuccess = () => resolve(req.result);
                    req.onerror = () => resolve(null);
                } catch (e) {
                    resolve(null);
                }
            });
            return localDbPromise;
        }

        function idbRequestToPromise(req) {
            return new Promise((resolve, reject) => {
                req.onsuccess = () => resolve(req.result);
                req.onerror = () => reject(req.error);
            });
        }

        function idbTxDone(tx) {
            return new Promise((resolve, reject) => {
                tx.oncomplete = () => resolve();
                tx.onerror = () => reject(tx.error);
                tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
            });
        }

        async function idbGetAll(storeName) {
            const dbx = await openLocalDb();
            if (!dbx) return null;
            const tx = dbx.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const items = await idbRequestToPromise(store.getAll());
            await idbTxDone(tx);
            return Array.isArray(items) ? items : [];
        }

        async function idbPut(storeName, value) {
            const dbx = await openLocalDb();
            if (!dbx) return false;
            const tx = dbx.transaction(storeName, 'readwrite');
            tx.objectStore(storeName).put(value);
            await idbTxDone(tx);
            return true;
        }

        async function idbDelete(storeName, key) {
            const dbx = await openLocalDb();
            if (!dbx) return false;
            const tx = dbx.transaction(storeName, 'readwrite');
            tx.objectStore(storeName).delete(key);
            await idbTxDone(tx);
            return true;
        }

        async function idbBulkPut(storeName, items) {
            const dbx = await openLocalDb();
            if (!dbx) return false;
            const tx = dbx.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            for (const item of items) store.put(item);
            await idbTxDone(tx);
            return true;
        }

        function normalizeStudentRecord(s) {
            const code = normalizeCode(s.studentId || s.id || '');
            if (!code) return null;
            return {
                studentId: code,
                name: (s.name || code).toString().trim(),
                group: (s.group || '').toString().trim(),
                completedItems: Array.isArray(s.completedItems) ? s.completedItems : [],
                savedCodeMap: (s.savedCodeMap && typeof s.savedCodeMap === 'object') ? s.savedCodeMap : {},
                gradesMap: (s.gradesMap && typeof s.gradesMap === 'object') ? s.gradesMap : {},
                updatedAt: s.updatedAt || new Date().toISOString()
            };
        }

        function normalizeTeacherRecord(t) {
            const code = normalizeCode(t.teacherCode || t.id || '');
            if (!code) return null;
            return {
                teacherCode: code,
                name: (t.name || code).toString().trim(),
                subject: (t.subject || 'Інформатика').toString().trim(),
                updatedAt: t.updatedAt || new Date().toISOString()
            };
        }

        function normalizeClassRecord(c) {
            const name = (c.name || '').toString().trim();
            if (!name) return null;
            return {
                name,
                teacherCode: normalizeCode(c.teacherCode || 'LEAD-TEACHER') || 'LEAD-TEACHER',
                teacherName: (c.teacherName || 'Головний вчитель').toString().trim(),
                updatedAt: c.updatedAt || new Date().toISOString()
            };
        }

        function readLocalStorageCaches() {
            try {
                const students = JSON.parse(localStorage.getItem('fallback_students_cache') || '[]');
                const teachers = JSON.parse(localStorage.getItem('fallback_colleagues_cache') || '[]');
                const classes = JSON.parse(localStorage.getItem('fallback_classes_cache') || '[]');
                return {
                    students: Array.isArray(students) ? students.map(normalizeStudentRecord).filter(Boolean) : [],
                    teachers: Array.isArray(teachers) ? teachers.map(normalizeTeacherRecord).filter(Boolean) : [],
                    classes: Array.isArray(classes) ? classes.map(normalizeClassRecord).filter(Boolean) : []
                };
            } catch (e) {
                return { students: [], teachers: [], classes: [] };
            }
        }

        function persistLocalFallbackCaches() {
            // Mirror to localStorage (sync) for backup/compatibility.
            localStorage.setItem('fallback_students_cache', JSON.stringify(window.allStudentsCache || []));
            localStorage.setItem('fallback_colleagues_cache', JSON.stringify(window.allColleaguesCache || []));
            localStorage.setItem('fallback_classes_cache', JSON.stringify(window.allClassesMetaCache || []));
            // Persist to IndexedDB (async, fire-and-forget).
            persistLocalDbCaches().catch(() => {});
        }

        async function persistLocalDbCaches() {
            const dbx = await openLocalDb();
            if (!dbx) return;
            const students = (window.allStudentsCache || []).map(normalizeStudentRecord).filter(Boolean);
            const teachers = (window.allColleaguesCache || []).map(normalizeTeacherRecord).filter(Boolean);
            const classes = (window.allClassesMetaCache || []).map(normalizeClassRecord).filter(Boolean);

            // Replace-store strategy keeps DB in sync with in-memory state (including deletions).
            await idbReplaceStore('students', students);
            await idbReplaceStore('teachers', teachers);
            await idbReplaceStore('classes', classes);
        }

        async function idbReplaceStore(storeName, items) {
            const dbx = await openLocalDb();
            if (!dbx) return;
            const tx = dbx.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            store.clear();
            for (const item of items) store.put(item);
            await idbTxDone(tx);
        }

        function preloadLocalCachesSync() {
            // Synchronous preload from localStorage mirror so UI has data immediately
            // (the main non-module script may run before this module finishes).
            const ls = readLocalStorageCaches();
            if (!Array.isArray(window.allStudentsCache) || window.allStudentsCache.length === 0) window.allStudentsCache = ls.students;
            if (!Array.isArray(window.allColleaguesCache) || window.allColleaguesCache.length === 0) window.allColleaguesCache = ls.teachers;
            if (!Array.isArray(window.allClassesMetaCache) || window.allClassesMetaCache.length === 0) window.allClassesMetaCache = ls.classes;
        }

        async function loadLocalFallbackCaches() {
            const ls = readLocalStorageCaches();
            // Make data available immediately.
            preloadLocalCachesSync();
            try {
                const dbx = await openLocalDb();
                if (!dbx) {
                    window.allStudentsCache = ls.students;
                    window.allColleaguesCache = ls.teachers;
                    window.allClassesMetaCache = ls.classes;
                    return;
                }
                let [students, teachers, classes] = await Promise.all([
                    idbGetAll('students'),
                    idbGetAll('teachers'),
                    idbGetAll('classes')
                ]);
                students = Array.isArray(students) ? students.map(normalizeStudentRecord).filter(Boolean) : [];
                teachers = Array.isArray(teachers) ? teachers.map(normalizeTeacherRecord).filter(Boolean) : [];
                classes = Array.isArray(classes) ? classes.map(normalizeClassRecord).filter(Boolean) : [];

                // One-time migration: if IndexedDB is empty but localStorage has data, import it.
                const dbEmpty = students.length === 0 && teachers.length === 0 && classes.length === 0;
                const lsHasData = ls.students.length > 0 || ls.teachers.length > 0 || ls.classes.length > 0;
                if (dbEmpty && lsHasData) {
                    students = ls.students;
                    teachers = ls.teachers;
                    classes = ls.classes;
                    await idbBulkPut('students', students);
                    await idbBulkPut('teachers', teachers);
                    await idbBulkPut('classes', classes);
                }

                window.allStudentsCache = students;
                window.allColleaguesCache = teachers;
                window.allClassesMetaCache = classes;
                // Keep localStorage mirror in sync.
                localStorage.setItem('fallback_students_cache', JSON.stringify(students));
                localStorage.setItem('fallback_colleagues_cache', JSON.stringify(teachers));
                localStorage.setItem('fallback_classes_cache', JSON.stringify(classes));
            } catch (e) {
                window.allStudentsCache = ls.students;
                window.allColleaguesCache = ls.teachers;
                window.allClassesMetaCache = ls.classes;
            }
        }

        async function initCloud() {
            // Load local DB first so the app works offline / without Firebase.
            await loadLocalFallbackCaches();
            refreshAllAdminAndJournalViews();
            try {
                if (typeof __firebase_config === 'undefined' || !__firebase_config) {
                    // No cloud config: run in local-database mode.
                    setSyncIndicator('local');
                    return;
                }
                const firebaseConfig = JSON.parse(__firebase_config);
                const app = initializeApp(firebaseConfig);
                auth = getAuth(app);
                db = getFirestore(app);

                if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
                    await signInWithCustomToken(auth, __initial_auth_token);
                } else {
                    await signInAnonymously(auth);
                }

                onAuthStateChanged(auth, (user) => {
                    if (user) {
                        cloudReady = true;
                        setSyncIndicator('online');
                        subscribeToPlatformCollections();
                        if (window.studentProfile && window.studentProfile.id) {
                            window.loginStudentByCode(window.studentProfile.id);
                        }
                    }
                });
            } catch (err) {
                // Firebase unavailable -> keep using local DB silently.
                setSyncIndicator('local');
            }
        }

        function subscribeToPlatformCollections() {
            if (!cloudReady || !db) return;

            const studentsCol = collection(db, 'artifacts', appId, 'public', 'data', 'student_accounts');
            onSnapshot(studentsCol, (snapshot) => {
                const list = [];
                snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
                window.allStudentsCache = list;
                persistLocalFallbackCaches();

                if (window.studentProfile && window.studentProfile.id) {
                    const currentStudentDoc = list.find(s => normalizeCode(s.studentId || s.id) === normalizeCode(window.studentProfile.id));
                    if (currentStudentDoc && currentStudentDoc.gradesMap && typeof currentStudentDoc.gradesMap === 'object') {
                        window.studentGrades = currentStudentDoc.gradesMap;
                        localStorage.setItem('student_grades_teal', JSON.stringify(window.studentGrades));
                        if (typeof window.updateStudentAverageGradeUI === 'function') window.updateStudentAverageGradeUI();
                        if (typeof window.updateTopicConfirmedGradeUI === 'function') window.updateTopicConfirmedGradeUI(window.currentItemKey || 'topic-1');
                        if (typeof window.renderSidebar === 'function') window.renderSidebar();
                    }
                }

                refreshAllAdminAndJournalViews();
            });

            const teachersCol = collection(db, 'artifacts', appId, 'public', 'data', 'teacher_accounts');
            onSnapshot(teachersCol, (snapshot) => {
                const list = [];
                snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
                window.allColleaguesCache = list;
                persistLocalFallbackCaches();
                refreshAllAdminAndJournalViews();
            });

            const classesCol = collection(db, 'artifacts', appId, 'public', 'data', 'school_classes');
            onSnapshot(classesCol, (snapshot) => {
                const list = [];
                snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
                window.allClassesMetaCache = list;
                persistLocalFallbackCaches();
                refreshAllAdminAndJournalViews();
            });
        }

        function refreshAllAdminAndJournalViews() {
            if (typeof window.renderAdminTeachersTable === 'function') window.renderAdminTeachersTable();
            if (typeof window.renderLeadClassesTable === 'function') window.renderLeadClassesTable();
            if (typeof window.renderAdminAllStudentsTable === 'function') window.renderAdminAllStudentsTable();
            if (typeof window.renderMyClassesUI === 'function') window.renderMyClassesUI();
        }

        function applyStudentAccountData(code, data) {
            window.studentProfile = {
                id: code,
                name: data.name || code,
                group: data.group || ''
            };
            localStorage.setItem('student_login_id_teal', code);
            localStorage.setItem('student_name_teal', window.studentProfile.name);
            localStorage.setItem('student_class_teal', window.studentProfile.group);

            if (Array.isArray(data.completedItems)) {
                window.completedItems = new Set(data.completedItems);
                localStorage.setItem('completed_topics_teal', JSON.stringify(data.completedItems));
            }
            if (data.savedCodeMap && typeof data.savedCodeMap === 'object') {
                window.studentSavedCode = data.savedCodeMap;
                localStorage.setItem('student_saved_code_teal', JSON.stringify(data.savedCodeMap));
            }
            if (data.gradesMap && typeof data.gradesMap === 'object') {
                window.studentGrades = data.gradesMap;
                localStorage.setItem('student_grades_teal', JSON.stringify(data.gradesMap));
            }

            if (typeof window.updateStudentBadgeUI === 'function') window.updateStudentBadgeUI();
            if (typeof window.updateStudentAverageGradeUI === 'function') window.updateStudentAverageGradeUI();
            if (typeof window.renderSidebar === 'function') window.renderSidebar();
            if (typeof window.selectItem === 'function') window.selectItem(window.currentItemKey || 'topic-1');
        }

        window.loginStudentByCode = async function(rawCode) {
            const code = normalizeCode(rawCode);
            if (!code) return { ok: false, error: 'Вкажіть правильний код учня.' };

            // Cloud mode (when Firebase is configured)
            if (cloudReady && db) {
                try {
                    const ref = doc(db, 'artifacts', appId, 'public', 'data', 'student_accounts', code);
                    const snap = await getDoc(ref);
                    if (!snap.exists()) {
                        return { ok: false, error: `Учня з кодом «${code}» не знайдено. Зверніться до вчителя.` };
                    }
                    applyStudentAccountData(code, snap.data());

                    if (typeof activeStudentUnsubscribe === 'function') {
                        activeStudentUnsubscribe();
                        activeStudentUnsubscribe = null;
                    }
                    activeStudentUnsubscribe = onSnapshot(ref, (liveSnap) => {
                        if (!liveSnap.exists()) return;
                        const liveData = liveSnap.data();
                        if (liveData.gradesMap && typeof liveData.gradesMap === 'object') {
                            window.studentGrades = liveData.gradesMap;
                            localStorage.setItem('student_grades_teal', JSON.stringify(window.studentGrades));
                            if (typeof window.updateStudentAverageGradeUI === 'function') window.updateStudentAverageGradeUI();
                            if (typeof window.updateTopicConfirmedGradeUI === 'function') window.updateTopicConfirmedGradeUI(window.currentItemKey || 'topic-1');
                            if (typeof window.renderSidebar === 'function') window.renderSidebar();
                        }
                        const syncLabel = document.getElementById('student-last-sync');
                        if (syncLabel && liveData.updatedAt) {
                            syncLabel.innerText = 'Хмара: ' + new Date(liveData.updatedAt).toLocaleTimeString('uk-UA');
                        }
                    });

                    return { ok: true };
                } catch (err) {
                    return { ok: false, error: 'Помилка підключення до хмари. Спробуйте ще раз.' };
                }
            }

            // Local database mode (IndexedDB/localStorage) - default
            const found = window.allStudentsCache.find(s => normalizeCode(s.studentId || s.id) === code);
            if (!found) {
                return { ok: false, error: `Учня з кодом «${code}» не знайдено в базі даних. Зверніться до вчителя.` };
            }
            applyStudentAccountData(code, found);
            const syncLabel = document.getElementById('student-last-sync');
            if (syncLabel) syncLabel.innerText = 'Локальна БД';
            return { ok: true };
        };

        window.cleanupActiveStudentListener = function() {
            if (typeof activeStudentUnsubscribe === 'function') {
                activeStudentUnsubscribe();
                activeStudentUnsubscribe = null;
            }
        };

        window.verifyTeacherCodeInCloud = async function(rawCode) {
            const code = normalizeCode(rawCode);
            if (!code) return null;
            if (cloudReady && db) {
                try {
                    const ref = doc(db, 'artifacts', appId, 'public', 'data', 'teacher_accounts', code);
                    const snap = await getDoc(ref);
                    if (snap.exists()) return { id: snap.id, ...snap.data() };
                } catch (e) {}
            }
            return window.allColleaguesCache.find(t => normalizeCode(t.teacherCode || t.id) === code) || null;
        };

        window.syncStudentProgressToCloud = async function() {
            const code = normalizeCode(window.studentProfile && window.studentProfile.id);
            if (!code) return;
            setSyncIndicator('syncing');

            const payload = {
                studentId: code,
                name: window.studentProfile.name,
                group: window.studentProfile.group || '',
                completedItems: Array.from(window.completedItems || []),
                savedCodeMap: window.studentSavedCode || {},
                gradesMap: window.studentGrades || {},
                updatedAt: new Date().toISOString()
            };

            const idx = window.allStudentsCache.findIndex(s => normalizeCode(s.studentId || s.id) === code);
            if (idx >= 0) window.allStudentsCache[idx] = { ...window.allStudentsCache[idx], ...payload };
            persistLocalFallbackCaches();

            if (cloudReady && db) {
                try {
                    const ref = doc(db, 'artifacts', appId, 'public', 'data', 'student_accounts', code);
                    await setDoc(ref, payload, { merge: true });
                } catch (e) {
                    // Cloud failed, but local DB is already saved.
                    setSyncIndicator('local');
                    const syncLabel = document.getElementById('student-last-sync');
                    if (syncLabel) syncLabel.innerText = 'Локально: ' + new Date().toLocaleTimeString('uk-UA');
                    return;
                }
            }

            setSyncIndicator(cloudReady && db ? 'online' : 'local');
            const syncLabel = document.getElementById('student-last-sync');
            if (syncLabel) {
                const t = new Date().toLocaleTimeString('uk-UA');
                syncLabel.innerText = (cloudReady && db) ? ('Хмара: ' + t) : ('Локально: ' + t);
            }
        };

        window.upsertTeacherAccount = async function(teacherObj) {
            const code = normalizeCode(teacherObj.teacherCode);
            const payload = {
                teacherCode: code,
                name: teacherObj.name.trim(),
                subject: (teacherObj.subject || 'Інформатика').trim(),
                updatedAt: new Date().toISOString()
            };
            const idx = window.allColleaguesCache.findIndex(t => normalizeCode(t.teacherCode || t.id) === code);
            if (idx >= 0) window.allColleaguesCache[idx] = { id: code, ...payload };
            else window.allColleaguesCache.push({ id: code, ...payload });
            persistLocalFallbackCaches();

            if (cloudReady && db) {
                const ref = doc(db, 'artifacts', appId, 'public', 'data', 'teacher_accounts', code);
                await setDoc(ref, payload, { merge: true });
            }
            refreshAllAdminAndJournalViews();
        };

        window.removeTeacherAccount = async function(code) {
            const norm = normalizeCode(code);
            window.allColleaguesCache = window.allColleaguesCache.filter(t => normalizeCode(t.teacherCode || t.id) !== norm);
            persistLocalFallbackCaches();
            if (cloudReady && db) {
                await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'teacher_accounts', norm));
            }
            refreshAllAdminAndJournalViews();
        };

        window.upsertClassMeta = async function(classObj, oldName) {
            const name = classObj.name.trim();
            const docId = encodeURIComponent(name);
            const payload = {
                name: name,
                teacherCode: classObj.teacherCode || 'LEAD-TEACHER',
                teacherName: classObj.teacherName || 'Головний вчитель',
                updatedAt: new Date().toISOString()
            };

            if (oldName && oldName !== name) {
                window.allClassesMetaCache = window.allClassesMetaCache.filter(c => c.name !== oldName);
                if (cloudReady && db) {
                    await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'school_classes', encodeURIComponent(oldName)));
                }
                for (const st of window.allStudentsCache) {
                    if ((st.group || '').trim() === oldName) {
                        st.group = name;
                        await window.upsertStudentAccount(st);
                    }
                }
            }

            const idx = window.allClassesMetaCache.findIndex(c => c.name === name);
            if (idx >= 0) window.allClassesMetaCache[idx] = { id: docId, ...payload };
            else window.allClassesMetaCache.push({ id: docId, ...payload });
            persistLocalFallbackCaches();

            if (cloudReady && db) {
                await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'school_classes', docId), payload, { merge: true });
            }
            refreshAllAdminAndJournalViews();
        };

        window.removeClassMeta = async function(className) {
            window.allClassesMetaCache = window.allClassesMetaCache.filter(c => c.name !== className);
            persistLocalFallbackCaches();
            if (cloudReady && db) {
                await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'school_classes', encodeURIComponent(className)));
            }
            refreshAllAdminAndJournalViews();
        };

        window.upsertStudentAccount = async function(studentObj) {
            const code = normalizeCode(studentObj.studentId || studentObj.id);
            const existing = window.allStudentsCache.find(s => normalizeCode(s.studentId || s.id) === code) || {};
            const payload = {
                studentId: code,
                name: studentObj.name.trim(),
                group: (studentObj.group || '').trim(),
                completedItems: studentObj.completedItems || existing.completedItems || [],
                savedCodeMap: studentObj.savedCodeMap || existing.savedCodeMap || {},
                gradesMap: studentObj.gradesMap || existing.gradesMap || {},
                updatedAt: new Date().toISOString()
            };

            const idx = window.allStudentsCache.findIndex(s => normalizeCode(s.studentId || s.id) === code);
            if (idx >= 0) window.allStudentsCache[idx] = { id: code, ...payload };
            else window.allStudentsCache.push({ id: code, ...payload });
            persistLocalFallbackCaches();

            if (cloudReady && db) {
                await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'student_accounts', code), payload, { merge: true });
            }
            refreshAllAdminAndJournalViews();
        };

        window.removeStudentAccount = async function(code) {
            const norm = normalizeCode(code);
            window.allStudentsCache = window.allStudentsCache.filter(s => normalizeCode(s.studentId || s.id) !== norm);
            persistLocalFallbackCaches();
            if (cloudReady && db) {
                await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'student_accounts', norm));
            }
            refreshAllAdminAndJournalViews();
        };

        window.saveGradeForStudentItem = async function(studentCode, itemKey, gradeValue) {
            const norm = normalizeCode(studentCode);
            const student = window.allStudentsCache.find(s => normalizeCode(s.studentId || s.id) === norm);
            if (!student) return;
            const gradesMap = { ...(student.gradesMap || {}) };
            if (gradeValue === '' || gradeValue === null || isNaN(Number(gradeValue))) {
                delete gradesMap[itemKey];
            } else {
                gradesMap[itemKey] = Number(gradeValue);
            }
            await window.upsertStudentAccount({
                ...student,
                studentId: norm,
                gradesMap
            });
        };

        initCloud();
})();
