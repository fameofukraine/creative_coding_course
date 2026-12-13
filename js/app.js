/* =========================================================================
   Основна логіка платформи: програма курсу, пісочниця, ролі, журнал
   ========================================================================= */
        const courseModules = [
            {
                moduleTitle: "Модуль 1. Цифрове мистецтво та творчість. Графічні побудови в p5.js",
                items: [
                    {
                        key: "topic-1",
                        type: "topic",
                        badge: "Модуль 1",
                        stepLabel: "Тема 1 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 1",
                        resources: [
                            {
                                title: "Generative Artistry — Інтерактивні туторіали",
                                desc: "Покрокове створення класичних творів генеративного мистецтва кодом.",
                                url: "https://generativeartistry.com/"
                            },
                            {
                                title: "p5.js Reference: random()",
                                desc: "Документація функції генерації випадкових чисел та вибору з масиву.",
                                url: "https://p5js.org/reference/p5/random/"
                            },
                            {
                                title: "OpenProcessing — Галерея генеративного арту",
                                desc: "Відкриті скетчі художників-програмістів для натхнення та аналізу.",
                                url: "https://openprocessing.org/"
                            }
                        ],
                        title: "Тема 1. Цифрове мистецтво. Дизайн та код. Генеративне мистецтво",
                        theory: "<p><b>Цифрове мистецтво (Digital Art)</b> — напрям сучасного мистецтва, де художнім інструментом виступають алгоритми та код.</p><p><b>Генеративне мистецтво</b> дозволяє митцю задавати правила, математичні залежності та елементи випадковості (<code>random()</code>), на основі яких комп'ютер створює унікальні композиції.</p>",
                        fact: "Функція random() робить кожен запуск скетчу неповторним, поєднуючи точність математики з живою варіативністю.",
                        tasks: {
                            basic: "Змініть кількість ітерацій циклу (40) та діапазон розмірів еліпсів у коді праворуч.",
                            medium: "Додайте генерацію прямокутників (rect) з випадковою прозорістю та змініть палітру кольорів.",
                            high: "Створіть генеративну абстрактну композицію з трьох типів геометричних примітивів та власною кольоровою гамою."
                        },
                        teacherHint: "Зверніть увагу учнів на четвертий параметр у fill(r, g, b, alpha) — прозорість створює ефект нашарування.",
                        code: `// Тема 1: Генеративний графічний арт
function setup() {
  createCanvas(360, 360);
  background(248, 250, 252);
  noStroke();
  for (let i = 0; i < 40; i++) {
    fill(13, 148, 136, random(50, 200));
    ellipse(random(width), random(height), random(20, 80));
  }
}
function draw() {}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
  background(15, 23, 42);
  noStroke();
  for (let i = 0; i < 60; i++) {
    fill(random([13, 20, 45]), random([148, 184, 212]), random([136, 166, 191]), random(60, 190));
    if (i % 2 === 0) ellipse(random(width), random(height), random(15, 70));
    else rect(random(width), random(height), random(15, 55), random(15, 55), 8);
  }
}`
                    },
                    {
                        key: "topic-2",
                        type: "topic",
                        badge: "Модуль 1",
                        stepLabel: "Тема 2 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 2",
                        resources: [
                            {
                                title: "p5.js Get Started — Структура скетчу",
                                desc: "Офіційний вступний посібник із поясненням setup() та draw().",
                                url: "https://p5js.org/tutorials/get-started/"
                            },
                            {
                                title: "The Coding Train — Code! Programming with p5.js",
                                desc: "Відеоуроки Деніела Шиффмана про цикл анімації та структуру проєкту.",
                                url: "https://thecodingtrain.com/tracks/code-programming-with-p5-js"
                            },
                            {
                                title: "p5.js Web Editor",
                                desc: "Хмарне середовище розробки для збереження та поширення p5.js скетчів.",
                                url: "https://editor.p5js.org/"
                            }
                        ],
                        title: "Тема 2. Програмування як середовище для творчості. Структура проєкту",
                        theory: "<p>Будь-який скетч у p5.js спирається на дві ключові функції:</p><ul class='list-disc pl-5 space-y-1'><li><code>setup()</code> — виконується один раз при старті програми;</li><li><code>draw()</code> — виконується безперервно (60 кадрів/с) для побудови руху й анімації.</li></ul>",
                        fact: "Напівпрозоре тло у функції draw() створює плавний шлейф за рухомими об'єктами.",
                        tasks: {
                            basic: "Змініть крок обертання angle += 0.03 на 0.08 і простежте за зміною швидкості.",
                            medium: "Додайте другий квадрат всередині першого, який обертається у протилежному напрямку (-angle).",
                            high: "Реалізуйте пульсацію розміру фігури за допомогою функції sin(frameCount * 0.05)."
                        },
                        teacherHint: "Перевірте розуміння різниці між одноразовим виконанням setup() та циклічним draw().",
                        code: `let angle = 0;
function setup() {
  createCanvas(360, 360);
  rectMode(CENTER);
}
function draw() {
  background(248, 250, 252, 40);
  translate(width / 2, height / 2);
  rotate(angle);
  stroke(13, 148, 136);
  strokeWeight(3);
  fill(204, 251, 241);
  rect(0, 0, 100, 100, 12);
  angle += 0.03;
}`,
                        referenceCode: `let angle = 0;
function setup() {
  createCanvas(360, 360);
  rectMode(CENTER);
}
function draw() {
  background(15, 23, 42, 35);
  translate(width / 2, height / 2);
  push();
  rotate(angle);
  stroke(20, 184, 166);
  noFill();
  rect(0, 0, 130, 130, 16);
  pop();
  rotate(-angle * 1.5);
  fill(204, 251, 241);
  rect(0, 0, 65, 65, 10);
  angle += 0.03;
}`
                    },
                    {
                        key: "topic-3",
                        type: "topic",
                        badge: "Модуль 1",
                        stepLabel: "Тема 3 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 3",
                        resources: [
                            {
                                title: "p5.js Reference: map()",
                                desc: "Детальний опис перетворення чисел з одного діапазону в інший.",
                                url: "https://p5js.org/reference/p5/map/"
                            },
                            {
                                title: "p5.js Variables & Change Tutorial",
                                desc: "Інтерактивний урок про системні змінні mouseX, mouseY та вирази.",
                                url: "https://p5js.org/tutorials/variables-and-change/"
                            },
                            {
                                title: "MDN JavaScript Expressions & Operators",
                                desc: "Довідник з арифметичних операторів та математичних виразів у JS.",
                                url: "https://developer.mozilla.org/uk/docs/Web/JavaScript/Guide/Expressions_and_operators"
                            }
                        ],
                        title: "Тема 3. Основні елементи мови. Використання змінних і виразів",
                        theory: "<p>Системні змінні <code>mouseX</code> та <code>mouseY</code> містять поточні координати курсора. Функція <code>map()</code> масштабує значення з одного діапазону в інший.</p>",
                        fact: "Функція map(mouseX, 0, width, 10, 90) автоматично перетворює координату курсора на діаметр кола.",
                        tasks: {
                            basic: "Змініть максимальний розмір кола у функції map() з 80 на 130.",
                            medium: "Зв'яжіть колір заливки (fill) із координатою mouseY за допомогою map().",
                            high: "Створіть симетричний пензель, який одночасно малює у (mouseX, mouseY) та (width - mouseX, mouseY)."
                        },
                        teacherHint: "Зверніть увагу на синтаксис map(value, start1, stop1, start2, stop2).",
                        code: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42, 30);
  let circleSize = map(mouseX, 0, width, 10, 80);
  fill(204, 251, 241);
  stroke(20, 184, 166);
  strokeWeight(2);
  ellipse(mouseX, mouseY, circleSize, circleSize);
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
  background(15, 23, 42);
}
function draw() {
  background(15, 23, 42, 20);
  let sz = map(mouseX, 0, width, 12, 70);
  let g = map(mouseY, 0, height, 100, 240);
  fill(20, g, 180, 180);
  noStroke();
  ellipse(mouseX, mouseY, sz, sz);
  ellipse(width - mouseX, mouseY, sz, sz);
}`
                    },
                    {
                        key: "topic-4",
                        type: "topic",
                        badge: "Модуль 1",
                        stepLabel: "Тема 4 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 4",
                        resources: [
                            {
                                title: "p5.js Conditionals & Interactivity",
                                desc: "Посібник із застосування умовних конструкцій if/else у графіці.",
                                url: "https://p5js.org/tutorials/conditionals-and-interactivity/"
                            },
                            {
                                title: "p5.js Repeating with Loops",
                                desc: "Побудова модульних сіток та геометричних орнаментів за допомогою циклів.",
                                url: "https://p5js.org/tutorials/repeating-with-loops/"
                            },
                            {
                                title: "p5.js Reference: dist()",
                                desc: "Обчислення відстані між двома точками на полотні для інтерактивних сіток.",
                                url: "https://p5js.org/reference/p5/dist/"
                            }
                        ],
                        title: "Тема 4. Алгоритми з розгалуженням та циклічні алгоритми",
                        theory: "<p>Поєднання вкладених циклів <code>for</code> та умов <code>if / else</code> дозволяє будувати процедурні орнаменти, мозаїки та модульні сітки.</p>",
                        fact: "Оператор остачі від ділення (%) ідеально підходить для чергування кольорів та форм у сітці.",
                        tasks: {
                            basic: "Змініть крок сітки step = 30 на 40 та розмір квадратів.",
                            medium: "Додайте умову: якщо відстань dist(mouseX, mouseY, x, y) < 60, змінюйте колір клітинки.",
                            high: "Побудуйте інтерактивну мозаїку, де форма (коло або квадрат) змінюється залежно від положення миші."
                        },
                        teacherHint: "Поясніть учням принцип роботи вкладеного циклу (x по горизонталі, y по вертикалі).",
                        code: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(248, 250, 252);
  let step = 30;
  for (let x = 20; x < width; x += step) {
    for (let y = 20; y < height; y += step) {
      if ((x + y) % 60 === 0) fill(13, 148, 136);
      else fill(51, 65, 85);
      noStroke();
      rect(x, y, 18, 18, 4);
    }
  }
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  let step = 30;
  for (let x = 20; x < width - 10; x += step) {
    for (let y = 20; y < height - 10; y += step) {
      let d = dist(mouseX, mouseY, x, y);
      if (d < 70) {
        fill(20, 184, 166);
        ellipse(x + 9, y + 9, 22, 22);
      } else {
        fill(51, 65, 85);
        rect(x, y, 16, 16, 4);
      }
    }
  }
}`
                    },
                    {
                        key: "topic-5",
                        type: "topic",
                        badge: "Модуль 1",
                        stepLabel: "Тема 5 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 5",
                        resources: [
                            {
                                title: "p5.js Reference: mousePressed()",
                                desc: "Обробка подій натискання кнопок миші в інтерактивних скетчах.",
                                url: "https://p5js.org/reference/p5/mousePressed/"
                            },
                            {
                                title: "p5.js Reference: keyPressed()",
                                desc: "Реакція програми на натискання клавіш клавіатури.",
                                url: "https://p5js.org/reference/p5/keyPressed/"
                            },
                            {
                                title: "p5.js Coordinate System & Shapes",
                                desc: "Довідник з координатної системи полотна та базових графічних примітивів.",
                                url: "https://p5js.org/tutorials/coordinates-and-shapes/"
                            }
                        ],
                        title: "Тема 5. Полотно, координати, кольори та обробка подій",
                        theory: "<p>Функції подій <code>mousePressed()</code> та <code>keyPressed()</code> дозволяють виконувати дії в момент кліку або натискання клавіші.</p>",
                        fact: "Клавіша пробілу або 'c' може очищати полотно, перетворюючи скетч на міні-редактор.",
                        tasks: {
                            basic: "Змініть розмір і колір кола, яке з'являється під час кліку.",
                            medium: "Додайте функцію keyPressed(), яка очищає полотно при натисканні будь-якої клавіші.",
                            high: "Створіть інтерактивний штамп, який при кожному кліку малює концентричну мішень із 3 кіл."
                        },
                        teacherHint: "Зверніть увагу, що background() у setup() не стирає попередні кліки.",
                        code: `function setup() {
  createCanvas(360, 360);
  background(248, 250, 252);
  fill(71, 85, 105);
  textAlign(CENTER);
  text("Клікайте мишею по полотну!", width / 2, 25);
}
function draw() {}
function mousePressed() {
  stroke(15, 23, 42);
  strokeWeight(2);
  fill(20, 184, 166);
  ellipse(mouseX, mouseY, 36, 36);
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
  background(248, 250, 252);
}
function draw() {}
function mousePressed() {
  noStroke();
  fill(15, 23, 42); ellipse(mouseX, mouseY, 44);
  fill(20, 184, 166); ellipse(mouseX, mouseY, 28);
  fill(248, 250, 252); ellipse(mouseX, mouseY, 12);
}
function keyPressed() {
  background(248, 250, 252);
}`
                    },
                    {
                        key: "miniproject-1",
                        type: "miniproject",
                        badge: "Мініпроєкт 1",
                        stepLabel: "Мініпроєкт Модуля 1",
                        resourcesTitle: "Корисні ресурси до Мініпроєкту 1",
                        resources: [
                            {
                                title: "International Typographic Style — Сітки в дизайні",
                                desc: "Принципи побудови модульних плакатів та композиційного балансу.",
                                url: "https://www.designishistory.com/home/swiss/"
                            },
                            {
                                title: "p5.js Reference: text() & textAlign()",
                                desc: "Оформлення типографіки та заголовків на графічному полотні.",
                                url: "https://p5js.org/reference/p5/text/"
                            },
                            {
                                title: "Coolors — Генератор гармонійних палітр",
                                desc: "Підбір контрастних кольорових схем для цифрового плаката.",
                                url: "https://coolors.co/"
                            }
                        ],
                        title: "Мініпроєкт 1. Генеративна листівка або інтерактивний плакат",
                        theory: "<p><b>Мета мініпроєкту:</b> об'єднати знання Модуля 1 (цикли, розгалуження, інтерактивність миші та кольорову композицію) для створення цілісного візуального плаката.</p>",
                        fact: "Хороший генеративний плакат поєднує стабільну композиційну сітку з динамічною реакцією на дії глядача.",
                        tasks: {
                            basic: "Створіть постер із геометричною сіткою та заголовком внизу полотна.",
                            medium: "Додайте зміну кольорів або масштабу елементів при русі миші.",
                            high: "Реалізуйте плакат із двома режимами відображення (перемикання кліком миші) та типографічним акцентом."
                        },
                        teacherHint: "Оцінюйте композиційну цілісність, роботу циклів, коректність координат та інтерактивність.",
                        code: `// Мініпроєкт 1: Генеративний плакат
let paletteMode = false;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(paletteMode ? 15 : 248, paletteMode ? 23 : 250, paletteMode ? 42 : 252);
  for (let x = 40; x <= 320; x += 40) {
    for (let y = 40; y <= 280; y += 40) {
      let sz = map(dist(mouseX, mouseY, x, y), 0, 300, 32, 8);
      fill(20, 184, 166);
      noStroke();
      ellipse(x, y, sz, sz);
    }
  }
  fill(paletteMode ? 255 : 15);
  textAlign(CENTER);
  textSize(16);
  text("GENERATIVE POSTER // 2026", width / 2, 330);
}
function mousePressed() {
  paletteMode = !paletteMode;
}`,
                        referenceCode: `let mode = 0;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(mode === 0 ? 15 : 248, mode === 0 ? 23 : 250, mode === 0 ? 42 : 252);
  for (let x = 45; x <= 315; x += 45) {
    for (let y = 45; y <= 270; y += 45) {
      let d = dist(mouseX, mouseY, x, y);
      let r = constrain(map(d, 0, 220, 36, 10), 10, 36);
      fill(mode === 0 ? '#14b8a6' : '#0f766e');
      noStroke();
      if ((x + y) % 90 === 0) ellipse(x, y, r);
      else rect(x - r/2, y - r/2, r, r, 4);
    }
  }
  fill(mode === 0 ? 255 : 15);
  textAlign(CENTER);
  textSize(15);
  text("CREATIVE CODING EXHIBITION", width / 2, 325);
}
function mousePressed() { mode = 1 - mode; }`
                    }
                ]
            },
            {
                moduleTitle: "Модуль 2. Функціональне та об'єктно-орієнтоване програмування",
                items: [
                    {
                        key: "topic-6",
                        type: "topic",
                        badge: "Модуль 2",
                        stepLabel: "Тема 6 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 6",
                        resources: [
                            {
                                title: "The Coding Train — Recursion in p5.js",
                                desc: "Візуальне пояснення рекурсивних викликів функцій на прикладі кіл Кантора.",
                                url: "https://thecodingtrain.com/challenges/77-recursion"
                            },
                            {
                                title: "MDN Functions Guide",
                                desc: "Створення власних параметричних функцій та повернення значень у JS.",
                                url: "https://developer.mozilla.org/uk/docs/Web/JavaScript/Guide/Functions"
                            },
                            {
                                title: "p5.js Examples: Recursion",
                                desc: "Офіційний інтерактивний приклад рекурсивної побудови в p5.js.",
                                url: "https://p5js.org/examples/repetition-recursion/"
                            }
                        ],
                        title: "Тема 6. Модульність. Функції. Рекурсія",
                        theory: "<p><b>Рекурсія</b> — виклик функцією самої себе з меншим масштабом або новим кроком, що дозволяє будувати самоподібні орнаменти.</p>",
                        fact: "Кожна рекурсивна функція обов'язково повинна мати базовий випадок (умову зупинки), наприклад if (d > 20).",
                        tasks: {
                            basic: "Змініть початковий діаметр 180 та поріг зупинки рекурсії d > 20.",
                            medium: "Додайте рекурсивні виклики по вертикалі (y + d/2 та y - d/2).",
                            high: "Створіть власну параметричну функцію малювання квітки або мандали з рекурсією."
                        },
                        teacherHint: "Наголосіть на небезпеці нескінченної рекурсії без умови виходу.",
                        code: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(248, 250, 252);
  drawCircle(width / 2, height / 2, 180);
}
function drawCircle(x, y, d) {
  stroke(13, 148, 136);
  noFill();
  ellipse(x, y, d);
  if (d > 25) {
    drawCircle(x + d / 2, y, d * 0.5);
    drawCircle(x - d / 2, y, d * 0.5);
  }
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  drawMandala(width / 2, height / 2, 160);
}
function drawMandala(x, y, d) {
  stroke(20, 184, 166, 180);
  noFill();
  ellipse(x, y, d);
  if (d > 30) {
    drawMandala(x + d * 0.45, y, d * 0.5);
    drawMandala(x - d * 0.45, y, d * 0.5);
    drawMandala(x, y + d * 0.45, d * 0.5);
    drawMandala(x, y - d * 0.45, d * 0.5);
  }
}`
                    },
                    {
                        key: "topic-7",
                        type: "topic",
                        badge: "Модуль 2",
                        stepLabel: "Тема 7 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 7",
                        resources: [
                            {
                                title: "The Nature of Code — Fractals",
                                desc: "Розділ книги Деніела Шиффмана про фрактальну геометрію та L-системи.",
                                url: "https://natureofcode.com/fractals/"
                            },
                            {
                                title: "p5.js Reference: push() та pop()",
                                desc: "Збереження та відновлення матриці трансформацій при розгалуженні.",
                                url: "https://p5js.org/reference/p5/push/"
                            },
                            {
                                title: "p5.js Examples: Recursive Tree",
                                desc: "Класичний приклад інтерактивного фрактального дерева в p5.js.",
                                url: "https://p5js.org/examples/repetition-recursive-tree/"
                            }
                        ],
                        title: "Тема 7. Фрактали як самоподібні структури",
                        theory: "<p><b>Фрактали</b> описують природні структури (дерева, сніжинки, берегові лінії) за допомогою повторюваних геометричних трансформацій.</p>",
                        fact: "Команди push() і pop() дозволяють розгалужувати систему координат у різні боки без втрати початкової точки.",
                        tasks: {
                            basic: "Змініть коефіцієнт зменшення гілки 0.67 на 0.72.",
                            medium: "Змініть товщину та колір лінії залежно від довжини гілки len.",
                            high: "Додайте центральну третю гілку або листя на кінцях найменших гілок (len <= 10)."
                        },
                        teacherHint: "Поясніть роль push() та pop() при побудові бінарного дерева.",
                        code: `let angle;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  angle = map(mouseX, 0, width, 0, PI / 2);
  translate(width / 2, height);
  stroke(20, 184, 166);
  strokeWeight(2);
  branch(80);
}
function branch(len) {
  line(0, 0, 0, -len);
  translate(0, -len);
  if (len > 8) {
    push(); rotate(angle); branch(len * 0.67); pop();
    push(); rotate(-angle); branch(len * 0.67); pop();
  }
}`,
                        referenceCode: `let angle;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  angle = map(mouseX, 0, width, 0.1, PI / 2.2);
  translate(width / 2, height);
  branch(85);
}
function branch(len) {
  strokeWeight(map(len, 8, 85, 1, 5));
  stroke(len < 16 ? '#99f6e4' : '#0d9488');
  line(0, 0, 0, -len);
  translate(0, -len);
  if (len > 8) {
    push(); rotate(angle); branch(len * 0.68); pop();
    push(); rotate(-angle); branch(len * 0.68); pop();
  }
}`
                    },
                    {
                        key: "topic-8",
                        type: "topic",
                        badge: "Модуль 2",
                        stepLabel: "Тема 8 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 8",
                        resources: [
                            {
                                title: "The Nature of Code — Particle Systems",
                                desc: "Проєктування систем частинок із використанням класів та масивів.",
                                url: "https://natureofcode.com/particles/"
                            },
                            {
                                title: "MDN JavaScript Classes",
                                desc: "Опис синтаксису class, constructor та методів об'єктів у JavaScript.",
                                url: "https://developer.mozilla.org/uk/docs/Web/JavaScript/Reference/Classes"
                            },
                            {
                                title: "p5.js Organizing Code with Objects",
                                desc: "Навчальний посібник зі створення інтерактивних об'єктів у p5.js.",
                                url: "https://p5js.org/tutorials/organizing-code-with-objects/"
                            }
                        ],
                        title: "Тема 8. Об'єкти та класи. Взаємодія об'єктів",
                        theory: "<p><b>Клас (class)</b> об'єднує дані (властивості) та поведінку (методи) об'єкта. Масив об'єктів дозволяє моделювати системи частинок.</p>",
                        fact: "Видалення «згаслих» частинок через splice() у зворотному циклі запобігає перевантаженню пам'яті.",
                        tasks: {
                            basic: "Змініть швидкість згасання прозорості this.alpha -= 3 на 1.5.",
                            medium: "Додайте гравітацію (this.vy += 0.05) у метод update().",
                            high: "Реалізуйте відбивання частинок від нижньої межі полотна (y >= height)."
                        },
                        teacherHint: "Зверніть увагу на конструкцію constructor(), update() та show().",
                        code: `class Particle {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.vx = random(-1.5, 1.5);
    this.vy = random(-2, -0.5);
    this.alpha = 255;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 3;
  }
  show() {
    noStroke();
    fill(20, 184, 166, this.alpha);
    ellipse(this.x, this.y, 12);
  }
  isFinished() { return this.alpha < 0; }
}
let particles = [];
function setup() { createCanvas(360, 360); }
function draw() {
  background(15, 23, 42);
  if (mouseIsPressed || particles.length < 15) {
    particles.push(new Particle(mouseX || width/2, mouseY || height/2));
  }
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].isFinished()) particles.splice(i, 1);
  }
}`,
                        referenceCode: `class Particle {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.vx = random(-2, 2);
    this.vy = random(-3, -1);
    this.alpha = 255;
  }
  update() {
    this.vy += 0.08;
    this.x += this.vx;
    this.y += this.vy;
    if (this.y > height - 6) { this.y = height - 6; this.vy *= -0.7; }
    this.alpha -= 2.5;
  }
  show() {
    noStroke();
    fill(20, 184, 166, this.alpha);
    ellipse(this.x, this.y, 10);
  }
  isFinished() { return this.alpha < 0; }
}
let particles = [];
function setup() { createCanvas(360, 360); }
function draw() {
  background(15, 23, 42);
  particles.push(new Particle(mouseX || width/2, mouseY || height/2));
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].isFinished()) particles.splice(i, 1);
  }
}`
                    },
                    {
                        key: "miniproject-2",
                        type: "miniproject",
                        badge: "Мініпроєкт 2",
                        stepLabel: "Мініпроєкт Модуля 2",
                        resourcesTitle: "Корисні ресурси до Мініпроєкту 2",
                        resources: [
                            {
                                title: "The Nature of Code — Autonomous Agents",
                                desc: "Моделювання поведінки автономних агентів та їхньої взаємодії у просторі.",
                                url: "https://natureofcode.com/autonomous-agents/"
                            },
                            {
                                title: "p5.js Examples: Flocking",
                                desc: "Симуляція зграйної поведінки об'єктів на основі класів.",
                                url: "https://p5js.org/examples/classes-and-objects-flocking/"
                            },
                            {
                                title: "p5.js Reference: createVector()",
                                desc: "Використання векторів положення та швидкості для фізичних симуляцій.",
                                url: "https://p5js.org/reference/p5/createVector/"
                            }
                        ],
                        title: "Мініпроєкт 2. Симуляція живої екосистеми або зоряного неба (ООП)",
                        theory: "<p><b>Мета мініпроєкту:</b> застосувати класи, об'єкти та рекурсивні/параметричні функції для побудови живої динамічної сцени.</p>",
                        fact: "Поєднання рухомих об'єктів класу з реакцією на наближення курсора створює відчуття «живого» середовища.",
                        tasks: {
                            basic: "Створіть масив із 25 об'єктів класу Firefly (світлячок), які плавно рухаються по полотну.",
                            medium: "Додайте з'єднувальні лінії між світлячками, які знаходяться ближче ніж 70 пікселів один до одного.",
                            high: "Додайте притягування або відштовхування об'єктів від курсора миші при натисканні кнопки."
                        },
                        teacherHint: "Перевірте використання класу, конструктора, методів об'єкта та масиву екземплярів.",
                        code: `// Мініпроєкт 2: Мережа світлячків (ООП)
class Firefly {
  constructor() {
    this.x = random(width); this.y = random(height);
    this.vx = random(-1.2, 1.2); this.vy = random(-1.2, 1.2);
  }
  move() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }
  display() {
    noStroke(); fill(20, 184, 166);
    ellipse(this.x, this.y, 7);
  }
}
let bugs = [];
function setup() {
  createCanvas(360, 360);
  for (let i = 0; i < 25; i++) bugs.push(new Firefly());
}
function draw() {
  background(15, 23, 42);
  for (let i = 0; i < bugs.length; i++) {
    bugs[i].move();
    bugs[i].display();
    for (let j = i + 1; j < bugs.length; j++) {
      let d = dist(bugs[i].x, bugs[i].y, bugs[j].x, bugs[j].y);
      if (d < 75) {
        stroke(20, 184, 166, map(d, 0, 75, 180, 0));
        line(bugs[i].x, bugs[i].y, bugs[j].x, bugs[j].y);
      }
    }
  }
}`,
                        referenceCode: `class Node {
  constructor() {
    this.x = random(width); this.y = random(height);
    this.vx = random(-1.5, 1.5); this.vy = random(-1.5, 1.5);
  }
  update() {
    if (mouseIsPressed) {
      this.x += (mouseX - this.x) * 0.02;
      this.y += (mouseY - this.y) * 0.02;
    }
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }
  draw() {
    noStroke(); fill(153, 246, 228);
    ellipse(this.x, this.y, 6);
  }
}
let nodes = [];
function setup() {
  createCanvas(360, 360);
  for (let i = 0; i < 30; i++) nodes.push(new Node());
}
function draw() {
  background(15, 23, 42);
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].update();
    nodes[i].draw();
    for (let j = i + 1; j < nodes.length; j++) {
      let d = dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      if (d < 80) {
        stroke(20, 184, 166, map(d, 0, 80, 200, 0));
        line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      }
    }
  }
}`
                    }
                ]
            },
            {
                moduleTitle: "Модуль 3. Робота з растровою графікою, анімаціями та мультимедіа",
                items: [
                    {
                        key: "topic-9",
                        type: "topic",
                        badge: "Модуль 3",
                        stepLabel: "Тема 9 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 9",
                        resources: [
                            {
                                title: "MDN JavaScript Array Reference",
                                desc: "Методи роботи зі списками: push(), pop(), splice(), map() та перебір.",
                                url: "https://developer.mozilla.org/uk/docs/Web/JavaScript/Reference/Global_Objects/Array"
                            },
                            {
                                title: "p5.js Examples: Kinetic Typography",
                                desc: "Анімація текстових рядків та окремих символів у p5.js.",
                                url: "https://p5js.org/examples/typography-kinetic-typography/"
                            },
                            {
                                title: "p5.js Reference: textSize() & textFont()",
                                desc: "Налаштування шрифтів, розміру та вирівнювання тексту на полотні.",
                                url: "https://p5js.org/reference/p5/textSize/"
                            }
                        ],
                        title: "Тема 9. Масиви (списки) та опрацювання текстових рядків",
                        theory: "<p>Масиви зберігають набори слів, кольорів або координат, а текстові рядки можна розбивати на окремі символи для кінетичної типографіки.</p>",
                        fact: "Функція random(array) у p5.js автоматично обирає випадковий елемент із переданого масиву.",
                        tasks: {
                            basic: "Додайте 3 власні слова до масиву words.",
                            medium: "Змінюйте розмір шрифту textSize() випадково для кожного нового слова.",
                            high: "Виведіть рядок посимвольно у вигляді хвилі, використовуючи sin() для координати Y кожної літери."
                        },
                        teacherHint: "Зверніть увагу на роботу індексів рядка textStr[i].",
                        code: `let words = ["CODE", "DESIGN", "TEAL", "CREATIVE", "P5JS", "ART"];
function setup() {
  createCanvas(360, 360);
  textAlign(CENTER, CENTER);
  textSize(20);
}
function draw() {
  background(248, 250, 252, 25);
  if (frameCount % 20 === 0) {
    fill(13, 148, 136);
    text(random(words), random(40, width - 40), random(40, height - 40));
  }
}`,
                        referenceCode: `let phrase = "CREATIVE CODING";
function setup() {
  createCanvas(360, 360);
  textAlign(CENTER, CENTER);
  textSize(18);
}
function draw() {
  background(15, 23, 42);
  for (let i = 0; i < phrase.length; i++) {
    let x = 40 + i * 20;
    let y = height / 2 + sin(frameCount * 0.08 + i * 0.4) * 35;
    fill(20, 184, 166);
    text(phrase[i], x, y);
  }
}`
                    },
                    {
                        key: "topic-10",
                        type: "topic",
                        badge: "Модуль 3",
                        stepLabel: "Тема 10 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 10",
                        resources: [
                            {
                                title: "p5.js Reference: noise()",
                                desc: "Генерація плавного шуму Перліна для природних текстур та ландшафтів.",
                                url: "https://p5js.org/reference/p5/noise/"
                            },
                            {
                                title: "p5.js Reference: loadPixels() & pixels[]",
                                desc: "Прямий доступ до масиву пікселів растрового зображення.",
                                url: "https://p5js.org/reference/p5/loadPixels/"
                            },
                            {
                                title: "p5.js Examples: Image & Pixel Manipulation",
                                desc: "Приклади обробки зображень та створення піксельних мозаїк.",
                                url: "https://p5js.org/examples/imported-media-image-transparency/"
                            }
                        ],
                        title: "Тема 10. Зображення як цілісний об'єкт та як масив пікселів",
                        theory: "<p>Растрове зображення складається з піксельної матриці. Програмна генерація сітки пікселів дозволяє створювати процедурні текстури та градієнти.</p>",
                        fact: "Зменшення кроку піксельної сітки підвищує деталізацію зображення.",
                        tasks: {
                            basic: "Змініть розмір блоку krok = 15 на 10.",
                            medium: "Використайте функцію noise(x * 0.02, y * 0.02) для створення плавної текстури Перліна.",
                            high: "Реалізуйте інтерактивну піксельну лупу, яка збільшує яскравість блоків біля курсора."
                        },
                        teacherHint: "Поясніть різницю між випадковим random() та плавним шумом Перліна noise().",
                        code: `function setup() {
  createCanvas(360, 360);
  noStroke();
}
function draw() {
  let krok = 15;
  for (let x = 0; x < width; x += krok) {
    for (let y = 0; y < height; y += krok) {
      let n = noise(x * 0.02, y * 0.02, frameCount * 0.02);
      fill(13, 148, 136, n * 255);
      rect(x, y, krok - 2, krok - 2, 3);
    }
  }
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
  noStroke();
}
function draw() {
  background(15, 23, 42);
  let krok = 14;
  for (let x = 0; x < width; x += krok) {
    for (let y = 0; y < height; y += krok) {
      let n = noise(x * 0.02, y * 0.02, frameCount * 0.02);
      let boost = dist(mouseX, mouseY, x, y) < 60 ? 1.5 : 1;
      fill(20, 184, 166, constrain(n * 220 * boost, 20, 255));
      rect(x, y, krok - 2, krok - 2, 3);
    }
  }
}`
                    },
                    {
                        key: "topic-11",
                        type: "topic",
                        badge: "Модуль 3",
                        stepLabel: "Тема 11 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 11",
                        resources: [
                            {
                                title: "p5.js Reference: translate() та rotate()",
                                desc: "Трансформації системи координат для побудови орбітальних систем.",
                                url: "https://p5js.org/reference/p5/translate/"
                            },
                            {
                                title: "The Nature of Code — Oscillation",
                                desc: "Гармонічні коливання, тригонометрія (sin, cos) та орбітальний рух.",
                                url: "https://natureofcode.com/oscillation/"
                            },
                            {
                                title: "p5.js Examples: Solar System",
                                desc: "Приклад ієрархічної анімації планет та супутників.",
                                url: "https://p5js.org/examples/transformation-rotate/"
                            }
                        ],
                        title: "Тема 11. Анімації, трансформації та моделювання орбітального руху",
                        theory: "<p>Послідовні трансформації <code>translate()</code> та <code>rotate()</code> дозволяють будувати складні орбітальні та планетарні системи.</p>",
                        fact: "Вкладені блоки push() і pop() дозволяють додати супутник навколо планети, яка сама обертається навколо центру.",
                        tasks: {
                            basic: "Змініть радіус орбіти (100) та швидкість обертання (0.03).",
                            medium: "Додайте другу планету на більшій орбіті з іншою швидкістю.",
                            high: "Додайте супутник, що обертається навколо рухомої планети."
                        },
                        teacherHint: "Продемонструйте ієрархію систем координат через вкладені push()/pop().",
                        code: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  translate(width / 2, height / 2);
  fill(20, 184, 166);
  noStroke();
  ellipse(0, 0, 50, 50);
  rotate(frameCount * 0.03);
  translate(100, 0);
  fill(204, 251, 241);
  ellipse(0, 0, 20, 20);
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  translate(width / 2, height / 2);
  noFill(); stroke(51, 65, 85); ellipse(0, 0, 220);
  noStroke(); fill(20, 184, 166); ellipse(0, 0, 48);
  rotate(frameCount * 0.025);
  translate(110, 0);
  fill(204, 251, 241); ellipse(0, 0, 22);
  rotate(frameCount * 0.08);
  translate(24, 0);
  fill(251, 191, 36); ellipse(0, 0, 8);
}`
                    },
                    {
                        key: "topic-12",
                        type: "topic",
                        badge: "Модуль 3",
                        stepLabel: "Тема 12 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 12",
                        resources: [
                            {
                                title: "p5.js Getting Started with WebGL in 3D",
                                desc: "Офіційний путівник з побудови тривимірних сцен, світла та 3D-примітивів.",
                                url: "https://p5js.org/tutorials/getting-started-with-webgl-in-3d/"
                            },
                            {
                                title: "p5.js Libraries Directory",
                                desc: "Каталог бібліотек розширення (p5.sound, ml5.js, p5.collide2D тощо).",
                                url: "https://p5js.org/libraries/"
                            },
                            {
                                title: "p5.js Reference: box(), sphere(), torus()",
                                desc: "Документація 3D-геометрії у режимі WEBGL.",
                                url: "https://p5js.org/reference/p5/torus/"
                            }
                        ],
                        title: "Тема 12. Бібліотеки та тривимірна графіка (WEBGL)",
                        theory: "<p>Передача параметра <code>WEBGL</code> у <code>createCanvas()</code> відкриває тривимірний простір із примітивами <code>box()</code>, <code>sphere()</code>, <code>torus()</code>.</p>",
                        fact: "У режимі WEBGL початок координат (0, 0, 0) автоматично знаходиться у центрі полотна.",
                        tasks: {
                            basic: "Замініть куб box(100) на тор torus(70, 22).",
                            medium: "Прив'яжіть кути обертання rotateX та rotateY до координат миші.",
                            high: "Створіть композицію з двох вкладених 3D-фігур, що обертаються в різних площинах."
                        },
                        teacherHint: "Нагадайте, що у WEBGL центр координат знаходиться посередині екрана.",
                        code: `function setup() {
  createCanvas(360, 360, WEBGL);
}
function draw() {
  background(248, 250, 252);
  rotateX(frameCount * 0.01);
  rotateY(frameCount * 0.015);
  fill(13, 148, 136);
  stroke(15, 23, 42);
  box(100);
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360, WEBGL);
}
function draw() {
  background(15, 23, 42);
  rotateX(map(mouseY, 0, height, -PI, PI));
  rotateY(map(mouseX, 0, width, -PI, PI));
  noFill(); stroke(20, 184, 166);
  torus(85, 20);
  rotateZ(frameCount * 0.02);
  fill(204, 251, 241, 180); stroke(15, 23, 42);
  box(55);
}`
                    },
                    {
                        key: "miniproject-3",
                        type: "miniproject",
                        badge: "Мініпроєкт 3",
                        stepLabel: "Мініпроєкт Модуля 3",
                        resourcesTitle: "Корисні ресурси до Мініпроєкту 3",
                        resources: [
                            {
                                title: "p5.js 3D Coordinates & Transformations",
                                desc: "Комбінування поворотів навколо осей X, Y, Z у просторових композиціях.",
                                url: "https://p5js.org/tutorials/coordinates-and-transformations/"
                            },
                            {
                                title: "p5.js Reference: ambientLight() & directionalLight()",
                                desc: "Налаштування об'ємного освітлення та матеріалів у 3D-сценах.",
                                url: "https://p5js.org/reference/p5/directionalLight/"
                            },
                            {
                                title: "p5.js Examples: 3D Geometries",
                                desc: "Інтерактивні приклади кінетичних скульптур у WEBGL.",
                                url: "https://p5js.org/examples/3d-geometries/"
                            }
                        ],
                        title: "Мініпроєкт 3. Кінетична 3D-скульптура або аудіовізуальна сцена",
                        theory: "<p><b>Мета мініпроєкту:</b> поєднати масиви, процедурну анімацію та 3D-трансформації WEBGL для створення інтерактивної скульптури.</p>",
                        fact: "Серія 3D-кілець або сфер із фазовим зсувом кута створює гіпнотичний кінетичний ефект.",
                        tasks: {
                            basic: "Побудуйте 5 концентричних 3D-кілець (torus), що обертаються з різною швидкістю.",
                            medium: "Додайте керування кутом огляду сцени за допомогою курсора миші.",
                            high: "Створіть пульсуючу 3D-хвилю з масиву сфер або кубів у просторі."
                        },
                        teacherHint: "Оцінюйте плавність анімації, роботу з циклами у 3D-просторі та інтерактивність.",
                        code: `// Мініпроєкт 3: Кінетична 3D-скульптура
function setup() {
  createCanvas(360, 360, WEBGL);
}
function draw() {
  background(15, 23, 42);
  rotateY(map(mouseX, 0, width, -1.5, 1.5));
  noFill();
  for (let i = 1; i <= 6; i++) {
    push();
    rotateX(frameCount * 0.015 * i);
    stroke(20, 184, 166, 220);
    strokeWeight(2);
    torus(i * 20, 3);
    pop();
  }
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360, WEBGL);
}
function draw() {
  background(15, 23, 42);
  rotateX(map(mouseY, 0, height, -1.2, 1.2));
  rotateY(map(mouseX, 0, width, -1.5, 1.5));
  noFill();
  for (let i = 1; i <= 7; i++) {
    push();
    rotateX(frameCount * 0.012 * i);
    rotateZ(frameCount * 0.008 * i);
    stroke(i % 2 === 0 ? '#14b8a6' : '#99f6e4');
    strokeWeight(2);
    torus(i * 18, 2.5);
    pop();
  }
}`
                    }
                ]
            },
            {
                moduleTitle: "Модуль 4. Інтерфейс програмного продукту та інтерактивні інсталяції",
                items: [
                    {
                        key: "topic-13",
                        type: "topic",
                        badge: "Модуль 4",
                        stepLabel: "Тема 13 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 13",
                        resources: [
                            {
                                title: "p5.js Reference: createSlider()",
                                desc: "Створення повзунків для керування параметрами програми в реальному часі.",
                                url: "https://p5js.org/reference/p5/createSlider/"
                            },
                            {
                                title: "p5.js Reference: createButton() & createSelect()",
                                desc: "Додавання кнопок та спадних меню в графічний інтерфейс скетчу.",
                                url: "https://p5js.org/reference/p5/createButton/"
                            },
                            {
                                title: "p5.js Creating & Styling HTML Elements",
                                desc: "Посібник із побудови DOM-інтерфейсу керування у p5.js.",
                                url: "https://p5js.org/tutorials/creating-and-styling-html/"
                            }
                        ],
                        title: "Тема 13. Графічний інтерфейс користувача (GUI) та API",
                        theory: "<p>Елементи керування <code>createSlider()</code>, <code>createButton()</code> дозволяють користувачу налаштовувати параметри скетчу в реальному часі.</p>",
                        fact: "GUI-панель перетворює звичайну анімацію на повноцінний генератор дизайну.",
                        tasks: {
                            basic: "Перемістіть слайдер і змініть діапазон значень на (20, 160, 60).",
                            medium: "Додайте другий слайдер для керування кількістю променів фігури.",
                            high: "Створіть кнопку 'Змінити палітру' через createButton(), яка перемикає кольори скетчу."
                        },
                        teacherHint: "Зверніть увагу на метод slider.value() для зчитування поточного значення.",
                        code: `let slider;
function setup() {
  createCanvas(360, 320);
  slider = createSlider(20, 180, 90);
  slider.position(20, 15);
}
function draw() {
  background(248, 250, 252);
  let r = slider.value();
  fill(13, 148, 136);
  noStroke();
  ellipse(width / 2, height / 2 + 15, r, r);
  fill(15, 23, 42);
  textAlign(CENTER);
  text("Діаметр: " + r + " px", width / 2, height - 15);
}`,
                        referenceCode: `let sizeSlider, countSlider;
function setup() {
  createCanvas(360, 320);
  sizeSlider = createSlider(30, 140, 80);
  sizeSlider.position(15, 12);
  countSlider = createSlider(3, 24, 12);
  countSlider.position(190, 12);
}
function draw() {
  background(15, 23, 42);
  translate(width / 2, height / 2 + 15);
  let n = countSlider.value();
  let r = sizeSlider.value();
  stroke(20, 184, 166);
  noFill();
  for (let i = 0; i < n; i++) {
    rotate(TWO_PI / n);
    ellipse(r / 2, 0, r, r / 2);
  }
}`
                    },
                    {
                        key: "topic-14",
                        type: "topic",
                        badge: "Модуль 4",
                        stepLabel: "Тема 14 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 14",
                        resources: [
                            {
                                title: "p5.js Reference: lerp()",
                                desc: "Лінійна інтерполяція значень для створення плавного інерційного руху.",
                                url: "https://p5js.org/reference/p5/lerp/"
                            },
                            {
                                title: "p5.js Reference: accelerationX / rotationX",
                                desc: "Зчитування даних акселерометра та гіроскопа мобільних пристроїв.",
                                url: "https://p5js.org/reference/p5/accelerationX/"
                            },
                            {
                                title: "p5.js Examples: Easing",
                                desc: "Демонстрація плавного слідування об'єкта за вказівником або сенсором.",
                                url: "https://p5js.org/examples/motion-easing/"
                            }
                        ],
                        title: "Тема 14. Дані сенсорів, інерція та фізичний відгук",
                        theory: "<p>Плавна інтерполяція координат (<code>pos += (target - pos) * easing</code>) імітує роботу інерційних сенсорів та акселерометра.</p>",
                        fact: "Коефіцієнт плавності (easing) від 0.03 до 0.15 робить рух природним і м'яким.",
                        tasks: {
                            basic: "Змініть коефіцієнт інерції 0.05 на 0.15 та порівняйте відгук.",
                            medium: "Додайте другий об'єкт із меншим коефіцієнтом (0.02), щоб утворився ланцюжок.",
                            high: "Реалізуйте віртуальний рівень (бульбашковий інклінометр), який показує відхилення від центру."
                        },
                        teacherHint: "Поясніть формулу лінійної інтерполяції (lerp).",
                        code: `let posX = 180, posY = 180;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(248, 250, 252);
  posX += (mouseX - posX) * 0.05;
  posY += (mouseY - posY) * 0.05;
  stroke(148, 163, 184);
  line(width / 2, height / 2, posX, posY);
  fill(13, 148, 136);
  noStroke();
  ellipse(posX, posY, 40, 40);
}`,
                        referenceCode: `let x1 = 180, y1 = 180, x2 = 180, y2 = 180;
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  x1 += (mouseX - x1) * 0.08;
  y1 += (mouseY - y1) * 0.08;
  x2 += (x1 - x2) * 0.04;
  y2 += (y1 - y2) * 0.04;
  stroke(51, 65, 85); noFill(); ellipse(width/2, height/2, 240);
  fill(20, 184, 166); noStroke(); ellipse(x1, y1, 34);
  fill(153, 246, 228); ellipse(x2, y2, 20);
}`
                    },
                    {
                        key: "topic-15",
                        type: "topic",
                        badge: "Модуль 4",
                        stepLabel: "Тема 15 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 15",
                        resources: [
                            {
                                title: "p5.js Reference: loadJSON() та loadTable()",
                                desc: "Завантаження структурованих даних із зовнішніх JSON та CSV джерел.",
                                url: "https://p5js.org/reference/p5/loadJSON/"
                            },
                            {
                                title: "The Coding Train — Working with Data & APIs",
                                desc: "Курс зі створення інтерактивної візуалізації відкритих наборів даних.",
                                url: "https://thecodingtrain.com/tracks/data-and-apis-in-javascript"
                            },
                            {
                                title: "Information is Beautiful — Галерея візуалізацій",
                                desc: "Приклади сучасного дизайну даних та інфографіки.",
                                url: "https://informationisbeautiful.net/"
                            }
                        ],
                        title: "Тема 15. Візуалізація даних із зовнішніх джерел",
                        theory: "<p><b>Data Visualization</b> перетворює числові масиви та структури даних на зрозумілі інтерактивні діаграми та графіки.</p>",
                        fact: "Підсвічування стовпця при наведенні курсора робить візуалізацію інформативною та інтерактивною.",
                        tasks: {
                            basic: "Додайте ще 2 числових показники до масиву dataVal.",
                            medium: "Додайте підписи місяців або категорій під кожним стовпчиком.",
                            high: "Зробіть підсвічування стовпця при наведенні миші та виведення детальної підказки зверху."
                        },
                        teacherHint: "Зверніть увагу на автоматичний розрахунок ширини стовпців width / dataVal.length.",
                        code: `let dataVal = [60, 140, 210, 90, 170];
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(248, 250, 252);
  let colWidth = width / dataVal.length;
  for (let i = 0; i < dataVal.length; i++) {
    fill(13, 148, 136);
    noStroke();
    rect(i * colWidth + 10, height - dataVal[i], colWidth - 20, dataVal[i], 6);
    fill(15, 23, 42);
    textAlign(CENTER);
    text(dataVal[i], i * colWidth + colWidth / 2, height - dataVal[i] - 8);
  }
}`,
                        referenceCode: `let dataVal = [85, 145, 220, 110, 195, 250];
let labels = ["Січ", "Лют", "Бер", "Кві", "Тра", "Чер"];
function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  let w = width / dataVal.length;
  for (let i = 0; i < dataVal.length; i++) {
    let x = i * w + 8;
    let h = dataVal[i];
    let y = height - h - 25;
    let hover = mouseX > x && mouseX < x + w - 16;
    fill(hover ? '#99f6e4' : '#0d9488');
    noStroke();
    rect(x, y, w - 16, h, 6);
    fill(248, 250, 252);
    textAlign(CENTER);
    textSize(11);
    text(dataVal[i], x + (w - 16)/2, y - 6);
    text(labels[i], x + (w - 16)/2, height - 8);
  }
}`
                    },
                    {
                        key: "topic-16",
                        type: "topic",
                        badge: "Модуль 4",
                        stepLabel: "Тема 16 з 16",
                        resourcesTitle: "Корисні ресурси до Теми 16",
                        resources: [
                            {
                                title: "p5.js Reference: atan2()",
                                desc: "Обчислення кута напрямку вектора для інтерактивних полів та інсталяцій.",
                                url: "https://p5js.org/reference/p5/atan2/"
                            },
                            {
                                title: "teamLab — Інтерактивні цифрові інсталяції",
                                desc: "Світові приклади імерсивних просторів, що реагують на рух глядача.",
                                url: "https://www.teamlab.art/"
                            },
                            {
                                title: "ml5.js — Комп'ютерний зір та розпізнавання жестів",
                                desc: "Бібліотека машинного навчання для інтерактивних камерних інсталяцій у p5.js.",
                                url: "https://ml5js.org/"
                            }
                        ],
                        title: "Тема 16. Поняття та приклади інтерактивних інсталяцій",
                        theory: "<p><b>Інтерактивна інсталяція</b> реагує на присутність та рухи глядача у просторі, змінюючи геометрію, колір або звук у реальному часі.</p>",
                        fact: "Функція atan2(mouseY - y, mouseX - x) обчислює точний кут напрямку від кожного елемента сітки до курсора.",
                        tasks: {
                            basic: "Змініть крок векторної сітки з 24 на 20 пікселів.",
                            medium: "Змінюйте довжину або колір вектора залежно від відстані до курсора миші.",
                            high: "Додайте режим інверсії (відштовхування векторів від курсора) при затиснутій кнопці миші."
                        },
                        teacherHint: "Поясніть геометричний зміст atan2(dy, dx).",
                        code: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  for (let x = 20; x < width; x += 24) {
    for (let y = 20; y < height; y += 24) {
      let angle = atan2(mouseY - y, mouseX - x);
      push();
      translate(x, y);
      rotate(angle);
      stroke(20, 184, 166);
      strokeWeight(2);
      line(0, 0, 14, 0);
      pop();
    }
  }
}`,
                        referenceCode: `function setup() {
  createCanvas(360, 360);
}
function draw() {
  background(15, 23, 42);
  for (let x = 20; x < width; x += 22) {
    for (let y = 20; y < height; y += 22) {
      let d = dist(mouseX, mouseY, x, y);
      let angle = atan2(mouseY - y, mouseX - x) + (mouseIsPressed ? PI : 0);
      let len = constrain(map(d, 0, 250, 18, 6), 6, 18);
      push();
      translate(x, y);
      rotate(angle);
      stroke(d < 90 ? '#99f6e4' : '#0d9488');
      strokeWeight(2);
      line(0, 0, len, 0);
      pop();
    }
  }
}`
                    },
                    {
                        key: "miniproject-4",
                        type: "miniproject",
                        badge: "Мініпроєкт 4",
                        stepLabel: "Мініпроєкт Модуля 4",
                        resourcesTitle: "Корисні ресурси до Мініпроєкту 4",
                        resources: [
                            {
                                title: "p5.js Reference: beginShape() & vertex()",
                                desc: "Побудова плавних кривих та графіків сигналу за набором вершин.",
                                url: "https://p5js.org/reference/p5/beginShape/"
                            },
                            {
                                title: "p5.js Examples: Sine Wave",
                                desc: "Моделювання хвильових процесів та фазових зсувів у p5.js.",
                                url: "https://p5js.org/examples/math-and-physics-sine-wave/"
                            },
                            {
                                title: "Laws of UX — Принципи зручного інтерфейсу",
                                desc: "Рекомендації з проєктування зрозумілих панелей керування.",
                                url: "https://lawsofux.com/"
                            }
                        ],
                        title: "Мініпроєкт 4. Інтерактивний дашборд або сенсорна панель керування",
                        theory: "<p><b>Мета мініпроєкту:</b> створити інтерактивний інтерфейс із елементами GUI (слайдери/регулятори) та візуалізацією змін у реальному часі.</p>",
                        fact: "Чітке візуальне відображення поточних параметрів робить програму зручною для користувача.",
                        tasks: {
                            basic: "Створіть панель із двома слайдерами, які змінюють швидкість та амплітуду хвилі.",
                            medium: "Додайте виведення числових значень усіх регуляторів на полотно.",
                            high: "Реалізуйте генератор хвильового патерну з регулюванням частоти, амплітуди та щільності точок."
                        },
                        teacherHint: "Оцінюйте зручність GUI-інтерфейсу, відсутність накладання тексту та коректність обчислень.",
                        code: `// Мініпроєкт 4: Інтерактивний хвильовий пульт
let freqSlider, ampSlider;
function setup() {
  createCanvas(360, 320);
  freqSlider = createSlider(1, 15, 5);
  freqSlider.position(15, 12);
  ampSlider = createSlider(10, 100, 50);
  ampSlider.position(190, 12);
}
function draw() {
  background(15, 23, 42);
  let freq = freqSlider.value() * 0.01;
  let amp = ampSlider.value();
  stroke(20, 184, 166);
  strokeWeight(3);
  noFill();
  beginShape();
  for (let x = 20; x <= width - 20; x += 6) {
    let y = height / 2 + sin(x * freq + frameCount * 0.05) * amp;
    vertex(x, y);
  }
  endShape();
}`,
                        referenceCode: `let freqSlider, ampSlider;
function setup() {
  createCanvas(360, 320);
  freqSlider = createSlider(1, 20, 6);
  freqSlider.position(15, 12);
  ampSlider = createSlider(10, 105, 55);
  ampSlider.position(190, 12);
}
function draw() {
  background(15, 23, 42);
  let freq = freqSlider.value() * 0.01;
  let amp = ampSlider.value();
  for (let layer = 0; layer < 3; layer++) {
    stroke(layer === 0 ? '#14b8a6' : '#5eead4');
    strokeWeight(2);
    noFill();
    beginShape();
    for (let x = 20; x <= width - 20; x += 5) {
      let y = height / 2 + sin(x * freq + frameCount * 0.05 + layer * 0.8) * (amp - layer * 12);
      vertex(x, y);
    }
    endShape();
  }
  fill(248, 250, 252); noStroke(); textSize(11);
  text("Частота: " + freqSlider.value() + " | Амплітуда: " + amp, 15, height - 12);
}`
                    }
                ]
            },
            {
                moduleTitle: "Підсумкова атестація курсу",
                items: [
                    {
                        key: "final-project",
                        type: "finalproject",
                        badge: "Підсумковий проєкт",
                        stepLabel: "Фінальний творчий медіапроєкт",
                        resourcesTitle: "Корисні ресурси до Підсумкового проєкту",
                        resources: [
                            {
                                title: "p5.js Showcase — Найкращі проєкти спільноти",
                                desc: "Добірка завершених інтерактивних медіапроєктів та генеративних робіт.",
                                url: "https://showcase.p5js.org/"
                            },
                            {
                                title: "p5.js Complete Reference",
                                desc: "Повний довідник усіх функцій, подій та класів бібліотеки p5.js.",
                                url: "https://p5js.org/reference/"
                            },
                            {
                                title: "The Nature of Code — Повний онлайн-посібник",
                                desc: "Комплексне джерело ідей для симуляцій, фізики, ООП та генеративного дизайну.",
                                url: "https://natureofcode.com/"
                            }
                        ],
                        title: "Підсумковий творчий медіапроєкт курсу «Креативне програмування»",
                        theory: "<p><b>Підсумковий творчий медіапроєкт</b> об'єднує всі набуті компетентності курсу: алгоритмічну композицію, об'єктно-орієнтований підхід (класи), анімацію та інтерактивну взаємодію з користувачем.</p><p>Захист проєкту передбачає демонстрацію працездатного скетчу в пісочниці, пояснення архітектури коду та відповіді на запитання вчителя.</p>",
                        fact: "Збережіть фінальну версію проєкту кнопкою «Зберегти роботу», щоб вчитель міг перевірити код і виставити підсумковий бал.",
                        tasks: {
                            basic: "Створіть інтерактивну арт-сцену з використанням циклу, анімації та реакції на рух миші.",
                            medium: "Використайте власний клас (ООП) для керування групою інтерактивних об'єктів та додайте перемикання режимів.",
                            high: "Реалізуйте комплексний інтерактивний арт-проєкт із класами, GUI-керуванням або 3D-графікою та авторською концепцією."
                        },
                        teacherHint: "Критерії оцінювання проєкту (12 балів): оригінальність ідеї (3 б.), використання ООП/функцій (3 б.), інтерактивність та анімація (3 б.), чистота коду й захист (3 б.).",
                        code: `// Підсумковий творчий медіапроєкт
class Orb {
  constructor(angleOffset, radius) {
    this.angle = angleOffset;
    this.radius = radius;
  }
  update() {
    this.angle += 0.02;
  }
  draw() {
    let x = width / 2 + cos(this.angle) * this.radius;
    let y = height / 2 + sin(this.angle) * this.radius;
    let d = dist(mouseX, mouseY, x, y);
    let sz = constrain(map(d, 0, 180, 26, 8), 8, 26);
    fill(d < 80 ? '#99f6e4' : '#14b8a6');
    noStroke();
    ellipse(x, y, sz);
  }
}

let orbs = [];
function setup() {
  createCanvas(360, 360);
  for (let r = 45; r <= 135; r += 30) {
    for (let a = 0; a < TWO_PI; a += PI / 4) {
      orbs.push(new Orb(a, r));
    }
  }
}
function draw() {
  background(15, 23, 42, 45);
  for (let orb of orbs) {
    orb.update();
    orb.draw();
  }
}`,
                        referenceCode: `class KineticAgent {
  constructor(angle, distFromCenter) {
    this.angle = angle;
    this.baseDist = distFromCenter;
  }
  update() {
    this.angle += mouseIsPressed ? -0.03 : 0.018;
  }
  show() {
    let pulse = sin(frameCount * 0.05 + this.baseDist * 0.05) * 12;
    let r = this.baseDist + pulse;
    let x = width / 2 + cos(this.angle) * r;
    let y = height / 2 + sin(this.angle) * r;
    let d = dist(mouseX, mouseY, x, y);
    let sz = constrain(map(d, 0, 160, 24, 7), 7, 24);
    stroke(20, 184, 166, 90);
    line(width / 2, height / 2, x, y);
    noStroke();
    fill(d < 70 ? '#fde68a' : '#14b8a6');
    ellipse(x, y, sz);
  }
}
let agents = [];
function setup() {
  createCanvas(360, 360);
  for (let r = 40; r <= 140; r += 25) {
    for (let a = 0; a < TWO_PI; a += PI / 6) {
      agents.push(new KineticAgent(a, r));
    }
  }
}
function draw() {
  background(15, 23, 42, 40);
  for (let ag of agents) {
    ag.update();
    ag.show();
  }
}`
                    }
                ]
            }
        ];

        const allCourseItems = [];
        courseModules.forEach(mod => {
            mod.items.forEach(item => {
                allCourseItems.push({ ...item, moduleTitle: mod.moduleTitle });
            });
        });

        window.currentItemKey = 'topic-1';
        window.currentTaskLevel = 'basic';
        window.completedItems = new Set(JSON.parse(localStorage.getItem('completed_topics_teal') || '[]'));
        window.studentSavedCode = JSON.parse(localStorage.getItem('student_saved_code_teal') || '{}');
        window.studentGrades = JSON.parse(localStorage.getItem('student_grades_teal') || '{}');
        window.studentProfile = {
            id: localStorage.getItem('student_login_id_teal') || '',
            name: localStorage.getItem('student_name_teal') || '',
            group: localStorage.getItem('student_class_teal') || ''
        };

        let isTeacherMode = localStorage.getItem('is_teacher_mode_teal') === 'true';
        let isLeadTeacher = localStorage.getItem('is_lead_teacher_teal') === 'true';
        let activeTeacherCode = localStorage.getItem('active_teacher_code_teal') || '';
        let activeTeacherName = localStorage.getItem('active_teacher_name_teal') || 'Головний вчитель';

        let currentAdminSubTab = 'teachers';
        window.adminSelectedClassFilter = '';
        let selectedJournalClassName = '';
        let activeGradingStudentCode = '';
        let inspectingStudentObj = null;

        const LEAD_TEACHER_PASSWORDS = ['TEACHER2026', 'CODE2026'];

        function getItemByKey(key) {
            return allCourseItems.find(it => it.key === key) || allCourseItems[0];
        }

        function generateRandomCode(prefix) {
            const num = Math.floor(1000 + Math.random() * 9000);
            return `${prefix}-${num}`;
        }

        function escapeHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function getAllKnownClasses() {
            const map = new Map();
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';
            (window.allClassesMetaCache || []).forEach(c => {
                if (c && c.name) {
                    map.set(c.name.trim(), {
                        name: c.name.trim(),
                        teacherCode: c.teacherCode || 'LEAD-TEACHER',
                        teacherName: c.teacherName || leadName
                    });
                }
            });
            (window.allStudentsCache || []).forEach(s => {
                const g = (s.group || '').trim();
                if (g && !map.has(g)) {
                    map.set(g, { name: g, teacherCode: 'LEAD-TEACHER', teacherName: leadName });
                }
            });
            return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'uk'));
        }

        // =====================================================================
        // SIDEBAR & LESSON NAVIGATION
        // =====================================================================
        window.renderSidebar = function() {
            const list = document.getElementById('modules-list');
            if (!list) return;
            list.innerHTML = '';

            courseModules.forEach(mod => {
                const modDiv = document.createElement('div');
                modDiv.className = 'space-y-1.5';

                const modHeader = document.createElement('div');
                modHeader.className = 'px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider leading-snug';
                modHeader.innerText = mod.moduleTitle;
                modDiv.appendChild(modHeader);

                mod.items.forEach(item => {
                    const isSelected = item.key === window.currentItemKey;
                    const isCompleted = window.completedItems.has(item.key);
                    const grade = window.studentGrades[item.key];
                    const isProject = item.type === 'miniproject' || item.type === 'finalproject';

                    const btn = document.createElement('button');
                    btn.className = `w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-start justify-between gap-2 ${
                        isSelected
                            ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20 font-semibold'
                            : isProject
                                ? 'bg-amber-50/70 text-slate-800 hover:bg-amber-100/70 border border-amber-200/70'
                                : 'text-slate-700 hover:bg-slate-100'
                    }`;
                    btn.onclick = () => {
                        selectItem(item.key);
                        document.getElementById('sidebar').classList.add('-translate-x-full');
                    };

                    const titleSpan = document.createElement('span');
                    titleSpan.className = 'leading-snug flex-1';
                    titleSpan.innerText = item.title;

                    const rightWrap = document.createElement('div');
                    rightWrap.className = 'flex items-center gap-1.5 shrink-0 mt-0.5';

                    if (!isTeacherMode && grade !== undefined && grade !== null) {
                        const gBadge = document.createElement('span');
                        gBadge.className = `px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                            isSelected ? 'bg-white text-teal-800' : 'bg-amber-200 text-amber-950'
                        }`;
                        gBadge.innerText = `${grade}б`;
                        rightWrap.appendChild(gBadge);
                    }

                    if (!isTeacherMode) {
                        const statusIcon = document.createElement('span');
                        if (isCompleted) {
                            statusIcon.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 ${isSelected ? 'text-teal-100' : 'text-teal-600'}"></i>`;
                        } else {
                            statusIcon.innerHTML = `<i data-lucide="circle" class="w-4 h-4 ${isSelected ? 'text-teal-200' : 'text-slate-300'}"></i>`;
                        }
                        rightWrap.appendChild(statusIcon);
                    }

                    btn.appendChild(titleSpan);
                    btn.appendChild(rightWrap);
                    modDiv.appendChild(btn);
                });

                list.appendChild(modDiv);
            });

            if (window.lucide) lucide.createIcons();
            updateProgress();
        };

        window.selectItem = function(key) {
            const item = getItemByKey(key);
            if (!item) return;

            window.currentItemKey = item.key;
            const idx = allCourseItems.findIndex(it => it.key === item.key);

            document.getElementById('topic-module-badge').innerText = item.badge;
            document.getElementById('topic-number-badge').innerText = item.stepLabel;
            document.getElementById('topic-title').innerText = item.title;
            document.getElementById('topic-theory-content').innerHTML = item.theory;
            document.getElementById('topic-fact-text').innerText = item.fact;

            renderTopicResources(item);
            window.updateTopicConfirmedGradeUI(item.key);
            setTaskLevel(window.currentTaskLevel);

            const hintEl = document.getElementById('teacher-hint-text');
            if (hintEl) hintEl.innerText = item.teacherHint || '';

            const checkbox = document.getElementById('topic-completed-checkbox');
            checkbox.checked = window.completedItems.has(item.key);

            document.getElementById('prev-topic-btn').disabled = (idx <= 0);
            document.getElementById('next-topic-btn').disabled = (idx >= allCourseItems.length - 1);

            if (!inspectingStudentObj) {
                const saved = window.studentSavedCode[item.key];
                setEditorCode(saved !== undefined ? saved : item.code);
            }

            renderSidebar();
            runCode();
        };

        function renderTopicResources(item) {
            const box = document.getElementById('topic-resources-box');
            const heading = document.getElementById('topic-resources-heading');
            const grid = document.getElementById('topic-resources-grid');
            if (!box || !heading || !grid) return;

            const resources = Array.isArray(item.resources) ? item.resources : [];
            if (resources.length === 0) {
                box.classList.add('hidden');
                return;
            }

            box.classList.remove('hidden');
            const label = item.resourcesTitle || `Корисні ресурси до ${item.badge}`;
            heading.innerHTML = `<i data-lucide="bookmark" class="w-4 h-4 text-teal-600"></i> <span>${escapeHtml(label)}</span>`;

            grid.innerHTML = resources.map(res => `
                <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer" 
                   class="group p-3.5 rounded-xl bg-teal-50/40 hover:bg-teal-50 border border-teal-200/80 hover:border-teal-400 transition-all flex flex-col justify-between gap-2">
                    <div class="flex items-start justify-between gap-2">
                        <span class="font-bold text-slate-900 group-hover:text-teal-900 text-xs leading-snug">${escapeHtml(res.title)}</span>
                        <i data-lucide="arrow-up-right" class="w-4 h-4 text-teal-600 shrink-0 mt-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
                    </div>
                    <p class="text-[11px] text-slate-600 leading-relaxed">${escapeHtml(res.desc)}</p>
                </a>
            `).join('');
        }

        window.setTaskLevel = function(lvl) {
            window.currentTaskLevel = lvl;
            const item = getItemByKey(window.currentItemKey);
            if (item && item.tasks) {
                document.getElementById('topic-task-text').innerText = item.tasks[lvl] || item.tasks.basic;
            }
            ['basic', 'medium', 'high'].forEach(l => {
                const btn = document.getElementById(`lvl-btn-${l}`);
                if (!btn) return;
                if (l === lvl) {
                    btn.className = 'px-2.5 py-1 rounded-md text-[11px] font-bold bg-teal-600 text-white transition-all';
                } else {
                    btn.className = 'px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-600 hover:bg-slate-100 transition-all';
                }
            });
        };

        function loadReferenceSolutionIntoEditor() {
            const item = getItemByKey(window.currentItemKey);
            if (item && item.referenceCode) {
                setEditorCode(item.referenceCode);
                runCode();
            }
        }

        function updateProgress() {
            const total = allCourseItems.length;
            const current = window.completedItems.size;
            const percentage = Math.round((current / total) * 100);
            const progText = document.getElementById('progress-text');
            const progBar = document.getElementById('progress-bar');
            if (progText) progText.innerText = `${percentage}%`;
            if (progBar) progBar.style.width = `${percentage}%`;
            localStorage.setItem('completed_topics_teal', JSON.stringify(Array.from(window.completedItems)));
        }

        window.updateTopicConfirmedGradeUI = function(key) {
            const badge = document.getElementById('topic-confirmed-grade-badge');
            if (!badge) return;
            const g = window.studentGrades[key];
            if (g !== undefined && g !== null && !isTeacherMode) {
                badge.innerText = `Оцінка: ${g} / 12`;
                badge.classList.remove('hidden');
            } else {
                badge.classList.add('hidden');
            }
        };

        window.updateStudentAverageGradeUI = function() {
            const pill = document.getElementById('student-grade-pill');
            const valEl = document.getElementById('student-avg-grade');
            if (!pill || !valEl) return;

            if (isTeacherMode || !window.studentProfile.id) {
                pill.classList.add('hidden');
                pill.classList.remove('sm:flex');
                return;
            }

            const vals = Object.values(window.studentGrades || {}).map(Number).filter(n => !isNaN(n) && n > 0);
            pill.classList.remove('hidden');
            pill.classList.add('sm:flex');
            if (vals.length === 0) {
                valEl.innerText = '— / 12';
            } else {
                const avg = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
                valEl.innerText = `${avg} / 12`;
            }
        };

        // =====================================================================
        // CODE EDITOR (milky code + teal comments) HIGHLIGHT OVERLAY
        // =====================================================================
        function escapeEditorHtml(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function highlightCodeForEditor(code) {
            const src = String(code || '');
            let out = '';
            let i = 0;
            const keywords = new Set([
                'function','return','const','let','var','if','else','for','while','do','switch','case','break','continue',
                'new','class','extends','super','this','try','catch','finally','throw','typeof','instanceof','in','of',
                'true','false','null','undefined','async','await','import','from','export','default'
            ]);

            function isIdentStart(ch) { return /[A-Za-z_$]/.test(ch); }
            function isIdent(ch) { return /[A-Za-z0-9_$]/.test(ch); }

            while (i < src.length) {
                const ch = src[i];
                const next = src[i + 1];

                // Line comment
                if (ch === '/' && next === '/') {
                    let j = i + 2;
                    while (j < src.length && src[j] !== '\n') j++;
                    out += '<span class="tok-comment">' + escapeEditorHtml(src.slice(i, j)) + '</span>';
                    i = j;
                    continue;
                }
                // Block comment
                if (ch === '/' && next === '*') {
                    let j = i + 2;
                    while (j < src.length && !(src[j] === '*' && src[j + 1] === '/')) j++;
                    j = Math.min(src.length, j + 2);
                    out += '<span class="tok-comment">' + escapeEditorHtml(src.slice(i, j)) + '</span>';
                    i = j;
                    continue;
                }
                // Strings
                if (ch === '"' || ch === "'" || ch === '`') {
                    const quote = ch;
                    let j = i + 1;
                    while (j < src.length) {
                        if (src[j] === '\\') { j += 2; continue; }
                        if (quote !== '`' && src[j] === '\n') break;
                        if (src[j] === quote) { j++; break; }
                        j++;
                    }
                    out += '<span class="tok-string">' + escapeEditorHtml(src.slice(i, j)) + '</span>';
                    i = j;
                    continue;
                }
                // Numbers
                if (/[0-9]/.test(ch)) {
                    let j = i + 1;
                    while (j < src.length && /[0-9.]/.test(src[j])) j++;
                    out += '<span class="tok-number">' + escapeEditorHtml(src.slice(i, j)) + '</span>';
                    i = j;
                    continue;
                }
                // Identifiers / keywords
                if (isIdentStart(ch)) {
                    let j = i + 1;
                    while (j < src.length && isIdent(src[j])) j++;
                    const token = src.slice(i, j);
                    if (keywords.has(token)) {
                        out += '<span class="tok-keyword">' + escapeEditorHtml(token) + '</span>';
                    } else {
                        out += escapeEditorHtml(token);
                    }
                    i = j;
                    continue;
                }

                out += escapeEditorHtml(ch);
                i++;
            }

            if (src.endsWith('\n')) out += ' ';
            return out;
        }

        function refreshEditorHighlight() {
            const editor = document.getElementById('code-editor');
            const hl = document.getElementById('code-highlight');
            if (!editor || !hl) return;
            hl.innerHTML = highlightCodeForEditor(editor.value);
            syncEditorScroll();
        }

        function syncEditorScroll() {
            const editor = document.getElementById('code-editor');
            const hl = document.getElementById('code-highlight');
            if (!editor || !hl) return;
            hl.scrollTop = editor.scrollTop;
            hl.scrollLeft = editor.scrollLeft;
        }

        function setEditorCode(code) {
            const editor = document.getElementById('code-editor');
            if (!editor) return;
            if (editor.dataset.hlReady !== '1') initCodeEditor();
            editor.value = code ?? '';
            refreshEditorHighlight();
        }

        function initCodeEditor() {
            const editor = document.getElementById('code-editor');
            if (!editor || editor.dataset.hlReady === '1') return;
            editor.dataset.hlReady = '1';
            editor.addEventListener('input', refreshEditorHighlight);
            editor.addEventListener('scroll', syncEditorScroll);
            editor.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = editor.selectionStart;
                    const end = editor.selectionEnd;
                    const val = editor.value;
                    editor.value = val.substring(0, start) + '  ' + val.substring(end);
                    editor.selectionStart = editor.selectionEnd = start + 2;
                    refreshEditorHighlight();
                }
            });
            refreshEditorHighlight();
        }

        // =====================================================================
        // SANDBOX EXECUTION & STUDENT WORK SAVING
        // =====================================================================
        function runCode() {
            const userCode = document.getElementById('code-editor').value;
            const consoleOut = document.getElementById('console-output');
            const container = document.getElementById('canvas-container');
            container.innerHTML = '';

            if (!userCode.trim()) {
                consoleOut.innerHTML = `<i data-lucide="info" class="w-3.5 h-3.5 text-slate-400"></i><span>Редактор порожній. Введіть код та натисніть "Запустити".</span>`;
                if (window.lucide) lucide.createIcons();
                return;
            }

            const iframe = document.createElement('iframe');
            iframe.id = 'sandbox-iframe';
            iframe.setAttribute('sandbox', 'allow-scripts');
            const safeUserCode = userCode.replace(/<\/script>/gi, '<\\/script>');

            iframe.srcdoc = `
                <!DOCTYPE html>
                <html lang="uk">
                <head>
                    <meta charset="UTF-8">
                    <style>
                        * { box-sizing: border-box; margin: 0; padding: 0; }
                        body {
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                            align-items: center;
                            min-height: 100vh;
                            background: transparent;
                            overflow: hidden;
                            font-family: sans-serif;
                        }
                        canvas {
                            display: block;
                            border-radius: 0.75rem;
                            max-width: 100%;
                            max-height: 92vh;
                            object-fit: contain;
                            box-shadow: 0 8px 24px rgba(2, 6, 23, 0.4);
                        }
                        input[type="range"] {
                            margin-top: 8px;
                            accent-color: #14b8a6;
                            cursor: pointer;
                        }
                    </style>
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js"><\/script>
                </head>
                <body>
                    <script>
                        window.onerror = function(message, source, lineno) {
                            window.parent.postMessage({ type: 'p5-error', message: message + ' (рядок ' + lineno + ')' }, '*');
                            return true;
                        };
                        try {
                            ${safeUserCode}
                            window.parent.postMessage({ type: 'p5-success' }, '*');
                        } catch (err) {
                            window.parent.postMessage({ type: 'p5-error', message: err.message }, '*');
                        }
                    <\/script>
                </body>
                </html>
            `;
            container.appendChild(iframe);
            consoleOut.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 text-teal-400 animate-spin"></i><span>Ініціалізація полотна p5.js...</span>`;
            if (window.lucide) lucide.createIcons();
        }

        window.addEventListener('message', (event) => {
            const consoleOut = document.getElementById('console-output');
            if (!event.data || !consoleOut) return;
            if (event.data.type === 'p5-success') {
                consoleOut.innerHTML = `<i data-lucide="check-circle" class="w-3.5 h-3.5 text-teal-400"></i><span>[Успіх]: Скетч успішно запущено.</span>`;
                if (window.lucide) lucide.createIcons();
            } else if (event.data.type === 'p5-error') {
                consoleOut.innerHTML = `<i data-lucide="alert-circle" class="w-3.5 h-3.5 text-rose-400"></i><span class="text-rose-400">[Помилка]: ${escapeHtml(event.data.message)}</span>`;
                if (window.lucide) lucide.createIcons();
            }
        });

        async function saveStudentWork() {
            const codeText = document.getElementById('code-editor').value;
            window.studentSavedCode[window.currentItemKey] = codeText;
            localStorage.setItem('student_saved_code_teal', JSON.stringify(window.studentSavedCode));

            const consoleOut = document.getElementById('console-output');
            if (!window.studentProfile.id && !isTeacherMode) {
                openAuthModal('student');
                return;
            }
            if (window.studentProfile.id) {
                await window.syncStudentProgressToCloud();
                consoleOut.innerHTML = `<i data-lucide="cloud-check" class="w-3.5 h-3.5 text-amber-400"></i><span class="text-amber-300">Роботу збережено в хмарі для перевірки вчителем!</span>`;
                if (window.lucide) lucide.createIcons();
            }
        }

        // =====================================================================
        // AUTHENTICATION & ROLE SWITCHING
        // =====================================================================
        window.updateStudentBadgeUI = function() {
            const badge = document.getElementById('student-name-badge');
            const uidDisplay = document.getElementById('student-uid-display');
            const footer = document.getElementById('student-session-footer');
            const studentLogoutBtn = document.getElementById('student-logout-header-btn');

            if (badge) {
                if (isTeacherMode) {
                    badge.innerText = activeTeacherName;
                } else if (window.studentProfile.id) {
                    badge.innerText = `${window.studentProfile.name} [${window.studentProfile.id}]`;
                } else {
                    badge.innerText = 'Увійти';
                }
            }

            if (studentLogoutBtn) {
                if (!isTeacherMode && window.studentProfile.id) {
                    studentLogoutBtn.classList.remove('hidden');
                    studentLogoutBtn.classList.add('flex');
                } else {
                    studentLogoutBtn.classList.add('hidden');
                    studentLogoutBtn.classList.remove('flex');
                }
            }

            if (uidDisplay) uidDisplay.innerText = window.studentProfile.id || 'Не авторизовано';
            if (footer) {
                if (!isTeacherMode && window.studentProfile.id) footer.classList.remove('hidden');
                else footer.classList.add('hidden');
            }
            if (window.lucide) lucide.createIcons();
        };

        function applyRoleUIState() {
            const leadBtn = document.getElementById('lead-all-classes-btn');
            const myClassesBtn = document.getElementById('teacher-my-classes-btn');
            const teacherLogoutBtn = document.getElementById('teacher-logout-btn');
            const hintsPanel = document.getElementById('teacher-hints-panel');
            const headerProgressContainer = document.getElementById('header-progress-container');
            const topicCompletedLabel = document.getElementById('topic-completed-label');
            const saveWorkBtn = document.getElementById('save-work-btn');

            if (isTeacherMode) {
                myClassesBtn.classList.remove('hidden');
                myClassesBtn.classList.add('flex');
                teacherLogoutBtn.classList.remove('hidden');
                teacherLogoutBtn.classList.add('flex');
                hintsPanel.classList.remove('hidden');

                if (headerProgressContainer) headerProgressContainer.classList.add('hidden');
                if (topicCompletedLabel) topicCompletedLabel.classList.add('hidden');
                if (saveWorkBtn) saveWorkBtn.classList.add('hidden');

                if (isLeadTeacher) {
                    leadBtn.classList.remove('hidden');
                    leadBtn.classList.add('flex');
                } else {
                    leadBtn.classList.add('hidden');
                    leadBtn.classList.remove('flex');
                }
            } else {
                leadBtn.classList.add('hidden');
                leadBtn.classList.remove('flex');
                myClassesBtn.classList.add('hidden');
                myClassesBtn.classList.remove('flex');
                teacherLogoutBtn.classList.add('hidden');
                teacherLogoutBtn.classList.remove('flex');
                hintsPanel.classList.add('hidden');

                if (headerProgressContainer) headerProgressContainer.classList.remove('hidden');
                if (topicCompletedLabel) topicCompletedLabel.classList.remove('hidden');
                if (saveWorkBtn) saveWorkBtn.classList.remove('hidden');
            }

            window.updateStudentBadgeUI();
            window.updateStudentAverageGradeUI();
            window.updateTopicConfirmedGradeUI(window.currentItemKey);
            if (window.lucide) lucide.createIcons();
        }

        function openAuthModal(defaultTab = 'student') {
            if (isTeacherMode) {
                openMyClassesModal();
                return;
            }
            const modal = document.getElementById('auth-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            switchAuthTab(defaultTab);
        }

        function closeAuthModal() {
            const modal = document.getElementById('auth-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function switchAuthTab(tab) {
            const stTab = document.getElementById('auth-tab-student');
            const tcTab = document.getElementById('auth-tab-teacher');
            const stIcon = document.getElementById('auth-tab-student-icon');
            const tcIcon = document.getElementById('auth-tab-teacher-icon');
            const stDot = document.getElementById('auth-tab-student-dot');
            const tcDot = document.getElementById('auth-tab-teacher-dot');
            const stPanel = document.getElementById('auth-panel-student');
            const tcPanel = document.getElementById('auth-panel-teacher');

            document.getElementById('student-auth-error').classList.add('hidden');
            document.getElementById('teacher-auth-error').classList.add('hidden');

            if (tab === 'student') {
                stTab.className = 'group p-3.5 rounded-2xl border-2 border-teal-600 bg-teal-50/70 text-left transition-all shadow-sm flex flex-col gap-2';
                stIcon.className = 'w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-sm transition-colors';
                stDot.className = 'w-2.5 h-2.5 rounded-full bg-teal-600';

                tcTab.className = 'group p-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-slate-300 text-left transition-all flex flex-col gap-2';
                tcIcon.className = 'w-9 h-9 rounded-xl bg-slate-200 text-slate-600 flex items-center justify-center transition-colors';
                tcDot.className = 'w-2.5 h-2.5 rounded-full bg-slate-300';

                stPanel.classList.remove('hidden');
                tcPanel.classList.add('hidden');
            } else {
                tcTab.className = 'group p-3.5 rounded-2xl border-2 border-slate-900 bg-slate-100/90 text-left transition-all shadow-sm flex flex-col gap-2';
                tcIcon.className = 'w-9 h-9 rounded-xl bg-slate-900 text-teal-400 flex items-center justify-center shadow-sm transition-colors';
                tcDot.className = 'w-2.5 h-2.5 rounded-full bg-slate-900';

                stTab.className = 'group p-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-slate-300 text-left transition-all flex flex-col gap-2';
                stIcon.className = 'w-9 h-9 rounded-xl bg-slate-200 text-slate-600 flex items-center justify-center transition-colors';
                stDot.className = 'w-2.5 h-2.5 rounded-full bg-slate-300';

                tcPanel.classList.remove('hidden');
                stPanel.classList.add('hidden');
            }
            if (window.lucide) lucide.createIcons();
        }

        async function submitStudentLogin() {
            const rawCode = document.getElementById('student-code-input').value;
            const errEl = document.getElementById('student-auth-error');
            errEl.classList.add('hidden');

            const res = await window.loginStudentByCode(rawCode);
            if (!res.ok) {
                errEl.innerText = res.error;
                errEl.classList.remove('hidden');
                return;
            }
            document.getElementById('student-code-input').value = '';
            closeAuthModal();
            applyRoleUIState();
        }

        async function submitTeacherLogin() {
            const raw = (document.getElementById('teacher-code-input').value || '').trim();
            const upper = raw.toUpperCase();
            const errEl = document.getElementById('teacher-auth-error');
            errEl.classList.add('hidden');

            if (!upper) {
                errEl.innerText = 'Введіть код вчителя або пароль головного вчителя.';
                errEl.classList.remove('hidden');
                return;
            }

            if (LEAD_TEACHER_PASSWORDS.includes(upper)) {
                isTeacherMode = true;
                isLeadTeacher = true;
                activeTeacherCode = 'LEAD-TEACHER';
                activeTeacherName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';

                localStorage.setItem('is_teacher_mode_teal', 'true');
                localStorage.setItem('is_lead_teacher_teal', 'true');
                localStorage.setItem('active_teacher_code_teal', activeTeacherCode);
                localStorage.setItem('active_teacher_name_teal', activeTeacherName);

                document.getElementById('teacher-code-input').value = '';
                closeAuthModal();
                applyRoleUIState();
                renderSidebar();
                return;
            }

            const foundTeacher = await window.verifyTeacherCodeInCloud(upper);
            if (!foundTeacher) {
                errEl.innerText = 'Невірний код вчителя або пароль. Зверніться до головного вчителя.';
                errEl.classList.remove('hidden');
                return;
            }

            isTeacherMode = true;
            isLeadTeacher = false;
            activeTeacherCode = (foundTeacher.teacherCode || foundTeacher.id || upper).toUpperCase();
            activeTeacherName = foundTeacher.name || activeTeacherCode;

            localStorage.setItem('is_teacher_mode_teal', 'true');
            localStorage.setItem('is_lead_teacher_teal', 'false');
            localStorage.setItem('active_teacher_code_teal', activeTeacherCode);
            localStorage.setItem('active_teacher_name_teal', activeTeacherName);

            document.getElementById('teacher-code-input').value = '';
            closeAuthModal();
            applyRoleUIState();
            renderSidebar();
        }

        function logoutStudentAccount() {
            if (typeof window.cleanupActiveStudentListener === 'function') {
                window.cleanupActiveStudentListener();
            }
            window.studentProfile = { id: '', name: '', group: '' };
            window.completedItems = new Set();
            window.studentSavedCode = {};
            window.studentGrades = {};

            localStorage.removeItem('student_login_id_teal');
            localStorage.removeItem('student_name_teal');
            localStorage.removeItem('student_class_teal');
            localStorage.removeItem('completed_topics_teal');
            localStorage.removeItem('student_saved_code_teal');
            localStorage.removeItem('student_grades_teal');

            applyRoleUIState();
            renderSidebar();
            selectItem(window.currentItemKey || 'topic-1');
        }

        function logoutTeacher() {
            isTeacherMode = false;
            isLeadTeacher = false;
            activeTeacherCode = '';
            activeTeacherName = '';
            inspectingStudentObj = null;

            localStorage.removeItem('is_teacher_mode_teal');
            localStorage.removeItem('is_lead_teacher_teal');
            localStorage.removeItem('active_teacher_code_teal');
            localStorage.removeItem('active_teacher_name_teal');

            document.getElementById('teacher-inspect-banner').classList.add('hidden');
            closeAllClassesAdminModal();
            closeMyClassesModal();
            applyRoleUIState();
            renderSidebar();
            selectItem(window.currentItemKey || 'topic-1');
        }

        // =====================================================================
        // LEAD TEACHER ADMINISTRATION ("ВСІ КЛАСИ")
        // =====================================================================
        function openAllClassesAdminModal(defaultSubTab = 'teachers') {
            if (!isLeadTeacher) return;
            const modal = document.getElementById('lead-admin-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            const savedLeadName = localStorage.getItem('lead_teacher_custom_name') || '';
            document.getElementById('lead-teacher-name-input').value = savedLeadName;
            switchAdminSubTab(defaultSubTab);
        }

        function closeAllClassesAdminModal() {
            const modal = document.getElementById('lead-admin-modal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function saveLeadTeacherProfileName() {
            const val = (document.getElementById('lead-teacher-name-input').value || '').trim();
            const finalName = val || 'Головний вчитель';
            localStorage.setItem('lead_teacher_custom_name', finalName);
            if (isLeadTeacher) {
                activeTeacherName = finalName;
                localStorage.setItem('active_teacher_name_teal', finalName);
                window.updateStudentBadgeUI();
            }
            window.renderAdminTeachersTable();
            window.renderLeadClassesTable();
            showAdminFeedback(`ПІБ головного вчителя збережено: ${finalName}`);
        }

        function switchAdminSubTab(tab) {
            currentAdminSubTab = tab;
            const tabs = ['teachers', 'classes', 'students'];
            tabs.forEach(t => {
                const btn = document.getElementById(`admin-tab-${t}`);
                const panel = document.getElementById(`admin-panel-${t}`);
                if (!btn || !panel) return;
                if (t === tab) {
                    btn.className = 'px-4 py-2.5 rounded-t-xl text-xs font-extrabold bg-white text-teal-800 border border-b-0 border-slate-200 flex items-center gap-2';
                    panel.classList.remove('hidden');
                } else {
                    btn.className = 'px-4 py-2.5 rounded-t-xl text-xs font-extrabold text-slate-600 hover:text-slate-900 flex items-center gap-2';
                    panel.classList.add('hidden');
                }
            });

            if (tab === 'teachers') window.renderAdminTeachersTable();
            if (tab === 'classes') window.renderLeadClassesTable();
            if (tab === 'students') {
                syncAdminClassDropdowns();
                window.renderAdminAllStudentsTable();
            }
            if (window.lucide) lucide.createIcons();
        }

        function showAdminFeedback(msg) {
            const banner = document.getElementById('admin-feedback-banner');
            if (!banner) return;
            banner.innerText = msg;
            banner.classList.remove('hidden');
            clearTimeout(window._adminFeedbackTimer);
            window._adminFeedbackTimer = setTimeout(() => {
                banner.classList.add('hidden');
            }, 4000);
        }

        window.renderAdminTeachersTable = function() {
            const tbody = document.getElementById('admin-teachers-tbody');
            if (!tbody) return;

            const classes = getAllKnownClasses();
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';
            const leadClasses = classes.filter(c => c.teacherCode === 'LEAD-TEACHER').map(c => c.name);

            let html = `
                <tr class="bg-teal-50/40">
                    <td class="py-3 px-4 font-extrabold text-slate-900">${escapeHtml(leadName)} <span class="text-[10px] px-1.5 py-0.5 rounded bg-teal-600 text-white ml-1">Головний</span></td>
                    <td class="py-3 px-4 text-slate-600">Інформатика</td>
                    <td class="py-3 px-4 font-mono font-bold text-teal-700">Пароль адміна</td>
                    <td class="py-3 px-4 text-slate-700 font-semibold">${leadClasses.length ? escapeHtml(leadClasses.join(', ')) : '—'}</td>
                    <td class="py-3 px-4 text-right text-slate-400 text-[11px]">Системний</td>
                </tr>
            `;

            (window.allColleaguesCache || []).forEach(t => {
                const code = (t.teacherCode || t.id || '').toUpperCase();
                const assigned = classes.filter(c => c.teacherCode === code).map(c => c.name);
                html += `
                    <tr class="hover:bg-slate-50">
                        <td class="py-3 px-4 font-bold text-slate-900">${escapeHtml(t.name)}</td>
                        <td class="py-3 px-4 text-slate-600">${escapeHtml(t.subject || 'Інформатика')}</td>
                        <td class="py-3 px-4">
                            <span class="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">${escapeHtml(code)}</span>
                            <button onclick="copyTextToClipboard('${escapeHtml(code)}')" class="ml-1 text-slate-400 hover:text-teal-600" title="Копіювати код">
                                <i data-lucide="copy" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                        <td class="py-3 px-4 text-slate-700 font-semibold">${assigned.length ? escapeHtml(assigned.join(', ')) : 'Не призначено'}</td>
                        <td class="py-3 px-4 text-right space-x-1">
                            <button onclick="startEditAdminTeacher('${escapeHtml(code)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50" title="Редагувати">
                                <i data-lucide="pencil" class="w-3.5 h-3.5 inline"></i>
                            </button>
                            <button onclick="deleteAdminTeacher('${escapeHtml(code)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50" title="Видалити">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });

            tbody.innerHTML = html;
            if (window.lucide) lucide.createIcons();
        };

        async function saveAdminTeacher() {
            const editCode = document.getElementById('edit-teacher-code-hidden').value.trim();
            const name = document.getElementById('admin-teacher-name-input').value.trim();
            const subject = document.getElementById('admin-teacher-subject-input').value.trim() || 'Інформатика';
            const customCode = document.getElementById('admin-teacher-custom-code').value.trim().toUpperCase();

            if (!name) {
                alert('Вкажіть прізвище та ім’я вчителя.');
                return;
            }

            const finalCode = editCode || customCode || generateRandomCode('TCH');
            await window.upsertTeacherAccount({ teacherCode: finalCode, name, subject });
            resetTeacherForm();
            showAdminFeedback(`Дані вчителя «${name}» (код: ${finalCode}) збережено.`);
        }

        function startEditAdminTeacher(code) {
            const t = (window.allColleaguesCache || []).find(item => (item.teacherCode || item.id) === code);
            if (!t) return;
            document.getElementById('edit-teacher-code-hidden').value = code;
            document.getElementById('admin-teacher-name-input').value = t.name || '';
            document.getElementById('admin-teacher-subject-input').value = t.subject || 'Інформатика';
            document.getElementById('admin-teacher-custom-code').value = code;
            document.getElementById('admin-teacher-custom-code').disabled = true;
            document.getElementById('teacher-form-heading').innerText = `Редагування вчителя: ${t.name}`;
            document.getElementById('save-teacher-btn-label').innerText = 'Оновити дані';
            document.getElementById('cancel-edit-teacher-btn').classList.remove('hidden');
        }

        function resetTeacherForm() {
            document.getElementById('edit-teacher-code-hidden').value = '';
            document.getElementById('admin-teacher-name-input').value = '';
            document.getElementById('admin-teacher-subject-input').value = 'Інформатика';
            document.getElementById('admin-teacher-custom-code').value = '';
            document.getElementById('admin-teacher-custom-code').disabled = false;
            document.getElementById('teacher-form-heading').innerText = 'Додати нового вчителя';
            document.getElementById('save-teacher-btn-label').innerText = 'Зберегти вчителя';
            document.getElementById('cancel-edit-teacher-btn').classList.add('hidden');
        }

        async function deleteAdminTeacher(code) {
            if (!confirm('Видалити обліковий запис цього вчителя?')) return;
            await window.removeTeacherAccount(code);
            showAdminFeedback('Вчителя видалено зі списку.');
        }

        function toggleLeadClassTeacherDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('lead-class-teacher-menu');
            const isHidden = menu.classList.contains('hidden');
            closeAllCustomDropdowns();
            if (isHidden) {
                populateLeadClassTeacherDropdown();
                menu.classList.remove('hidden');
            }
        }

        function populateLeadClassTeacherDropdown() {
            const menu = document.getElementById('lead-class-teacher-menu');
            if (!menu) return;
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';
            let itemsHtml = `
                <button type="button" onclick="selectLeadClassTeacher('LEAD-TEACHER', '${escapeHtml(leadName)} (Головний вчитель)')" 
                        class="w-full text-left px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-teal-50 hover:text-teal-800 flex items-center justify-between">
                    <span>${escapeHtml(leadName)} (Головний вчитель)</span>
                    <span class="text-[10px] font-mono text-teal-600">LEAD</span>
                </button>
            `;
            (window.allColleaguesCache || []).forEach(t => {
                const code = (t.teacherCode || t.id || '').toUpperCase();
                itemsHtml += `
                    <button type="button" onclick="selectLeadClassTeacher('${escapeHtml(code)}', '${escapeHtml(t.name)} [${escapeHtml(code)}]')" 
                            class="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 flex items-center justify-between border-t border-slate-100">
                        <span>${escapeHtml(t.name)}</span>
                        <span class="text-[10px] font-mono text-slate-400">${escapeHtml(code)}</span>
                    </button>
                `;
            });
            menu.innerHTML = itemsHtml;
        }

        function selectLeadClassTeacher(code, labelText) {
            document.getElementById('admin-class-teacher-code').value = code;
            document.getElementById('lead-class-teacher-label').innerText = labelText;
            document.getElementById('lead-class-teacher-menu').classList.add('hidden');
        }

        window.renderLeadClassesTable = function() {
            const tbody = document.getElementById('admin-classes-tbody');
            if (!tbody) return;
            const classes = getAllKnownClasses();
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';

            if (!document.getElementById('edit-class-original-name').value) {
                const curCode = document.getElementById('admin-class-teacher-code').value;
                if (curCode === 'LEAD-TEACHER') {
                    document.getElementById('lead-class-teacher-label').innerText = `${leadName} (Головний вчитель)`;
                }
            }

            if (classes.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" class="py-6 px-4 text-center text-slate-400">Ще не створено жодного класу. Додайте перший клас вище.</td></tr>`;
                return;
            }

            tbody.innerHTML = classes.map(cls => {
                const count = (window.allStudentsCache || []).filter(s => (s.group || '').trim() === cls.name).length;
                let teacherDisplay = cls.teacherName;
                if (cls.teacherCode === 'LEAD-TEACHER') {
                    teacherDisplay = `${leadName} (Головний вчитель)`;
                } else {
                    const foundT = (window.allColleaguesCache || []).find(t => (t.teacherCode || t.id) === cls.teacherCode);
                    if (foundT) teacherDisplay = `${foundT.name} [${cls.teacherCode}]`;
                }

                return `
                    <tr class="hover:bg-slate-50 cursor-pointer" onclick="openClassStudentsFromAdmin('${escapeHtml(cls.name)}')">
                        <td class="py-3 px-4 font-extrabold text-teal-800 underline decoration-teal-300">${escapeHtml(cls.name)}</td>
                        <td class="py-3 px-4 font-semibold text-slate-700">${escapeHtml(teacherDisplay)}</td>
                        <td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full bg-slate-100 font-bold text-slate-700">${count} учн.</span></td>
                        <td class="py-3 px-4 text-right space-x-1" onclick="event.stopPropagation()">
                            <button onclick="openClassStudentsFromAdmin('${escapeHtml(cls.name)}')" class="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-[11px] inline-flex items-center gap-1">
                                <i data-lucide="users" class="w-3 h-3"></i>
                                <span>Учні класу</span>
                            </button>
                            <button onclick="startEditAdminClass('${escapeHtml(cls.name)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50" title="Редагувати клас">
                                <i data-lucide="pencil" class="w-3.5 h-3.5 inline"></i>
                            </button>
                            <button onclick="deleteAdminClass('${escapeHtml(cls.name)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50" title="Видалити клас">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            if (window.lucide) lucide.createIcons();
        };

        async function saveAdminClass() {
            const oldName = document.getElementById('edit-class-original-name').value.trim();
            const name = document.getElementById('admin-class-name-input').value.trim();
            const teacherCode = document.getElementById('admin-class-teacher-code').value || 'LEAD-TEACHER';
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';

            if (!name) {
                alert('Вкажіть назву класу (наприклад, 10-А).');
                return;
            }

            let teacherName = leadName;
            if (teacherCode !== 'LEAD-TEACHER') {
                const foundT = (window.allColleaguesCache || []).find(t => (t.teacherCode || t.id) === teacherCode);
                teacherName = foundT ? foundT.name : teacherCode;
            }

            await window.upsertClassMeta({ name, teacherCode, teacherName }, oldName);
            resetClassForm();
            showAdminFeedback(`Клас «${name}» збережено та закріплено за вчителем.`);
        }

        function startEditAdminClass(className) {
            const cls = getAllKnownClasses().find(c => c.name === className);
            if (!cls) return;
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';
            document.getElementById('edit-class-original-name').value = cls.name;
            document.getElementById('admin-class-name-input').value = cls.name;
            document.getElementById('admin-class-teacher-code').value = cls.teacherCode || 'LEAD-TEACHER';
            document.getElementById('lead-class-teacher-label').innerText =
                cls.teacherCode === 'LEAD-TEACHER' ? `${leadName} (Головний вчитель)` : `${cls.teacherName} [${cls.teacherCode}]`;
            document.getElementById('class-form-heading').innerText = `Редагування класу: ${cls.name}`;
            document.getElementById('save-class-btn-label').innerText = 'Оновити клас';
            document.getElementById('cancel-edit-class-btn').classList.remove('hidden');
        }

        function resetClassForm() {
            const leadName = localStorage.getItem('lead_teacher_custom_name') || 'Головний вчитель';
            document.getElementById('edit-class-original-name').value = '';
            document.getElementById('admin-class-name-input').value = '';
            document.getElementById('admin-class-teacher-code').value = 'LEAD-TEACHER';
            document.getElementById('lead-class-teacher-label').innerText = `${leadName} (Головний вчитель)`;
            document.getElementById('class-form-heading').innerText = 'Створити або редагувати клас';
            document.getElementById('save-class-btn-label').innerText = 'Зберегти клас';
            document.getElementById('cancel-edit-class-btn').classList.add('hidden');
        }

        async function deleteAdminClass(className) {
            if (!confirm(`Видалити клас «${className}» зі списку класів?`)) return;
            await window.removeClassMeta(className);
            showAdminFeedback(`Клас «${className}» видалено.`);
        }

        function openClassStudentsFromAdmin(className) {
            window.adminSelectedClassFilter = className;
            switchAdminSubTab('students');
        }

        function syncAdminClassDropdowns() {
            const classes = getAllKnownClasses();
            const sharedHidden = document.getElementById('admin-shared-student-class');
            const sharedLabel = document.getElementById('admin-shared-class-dropdown-label');
            const filterLabel = document.getElementById('admin-filter-class-label');
            const banner = document.getElementById('admin-selected-class-banner');
            const bannerTitle = document.getElementById('admin-selected-class-title');

            if (window.adminSelectedClassFilter) {
                sharedHidden.value = window.adminSelectedClassFilter;
                sharedLabel.innerText = window.adminSelectedClassFilter;
                filterLabel.innerText = window.adminSelectedClassFilter;
                banner.classList.remove('hidden');
                bannerTitle.innerText = window.adminSelectedClassFilter;
            } else {
                filterLabel.innerText = 'Всі класи';
                banner.classList.add('hidden');
                if (!sharedHidden.value && classes.length > 0) {
                    sharedHidden.value = classes[0].name;
                    sharedLabel.innerText = classes[0].name;
                } else if (classes.length === 0) {
                    sharedHidden.value = '';
                    sharedLabel.innerText = 'Створіть клас у п.2';
                }
            }
        }

        function toggleAdminSharedClassDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('admin-shared-class-dropdown-menu');
            const isHidden = menu.classList.contains('hidden');
            closeAllCustomDropdowns();
            if (isHidden) {
                const classes = getAllKnownClasses();
                menu.innerHTML = classes.length
                    ? classes.map(c => `
                        <button type="button" onclick="selectAdminSharedClass('${escapeHtml(c.name)}')" 
                                class="w-full text-left px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-teal-50 hover:text-teal-800 border-b border-slate-50 last:border-b-0">
                            ${escapeHtml(c.name)}
                        </button>
                    `).join('')
                    : `<div class="px-3.5 py-2 text-xs text-slate-400">Спочатку додайте клас у п.2</div>`;
                menu.classList.remove('hidden');
            }
        }

        function selectAdminSharedClass(className) {
            document.getElementById('admin-shared-student-class').value = className;
            document.getElementById('admin-shared-class-dropdown-label').innerText = className;
            document.getElementById('admin-shared-class-dropdown-menu').classList.add('hidden');
        }

        function toggleAdminFilterClassDropdown(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('admin-filter-class-menu');
            const isHidden = menu.classList.contains('hidden');
            closeAllCustomDropdowns();
            if (isHidden) {
                const classes = getAllKnownClasses();
                let html = `
                    <button type="button" onclick="selectAdminFilterClass('')" 
                            class="w-full text-left px-3.5 py-2 text-xs font-extrabold text-teal-700 hover:bg-teal-50 border-b border-slate-100">
                        Всі класи
                    </button>
                `;
                html += classes.map(c => `
                    <button type="button" onclick="selectAdminFilterClass('${escapeHtml(c.name)}')" 
                            class="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800">
                        ${escapeHtml(c.name)}
                    </button>
                `).join('');
                menu.innerHTML = html;
                menu.classList.remove('hidden');
            }
        }

        function selectAdminFilterClass(className) {
            window.adminSelectedClassFilter = className;
            document.getElementById('admin-filter-class-menu').classList.add('hidden');
            syncAdminClassDropdowns();
            renderAdminAllStudentsTable();
        }

        function clearAdminClassFilter() {
            window.adminSelectedClassFilter = '';
            syncAdminClassDropdowns();
            renderAdminAllStudentsTable();
        }

        function toggleAdminStudentAddMode(mode) {
            const singleBox = document.getElementById('admin-single-student-box');
            const bulkBox = document.getElementById('admin-bulk-student-box');
            const singleBtn = document.getElementById('btn-open-single-student-form');
            const bulkBtn = document.getElementById('btn-open-bulk-student-form');

            if (mode === 'single') {
                const opening = singleBox.classList.contains('hidden');
                singleBox.classList.toggle('hidden', !opening);
                bulkBox.classList.add('hidden');
                singleBtn.classList.toggle('bg-teal-600', opening);
                singleBtn.classList.toggle('text-white', opening);
                bulkBtn.classList.remove('bg-teal-600', 'text-white');
                if (opening) {
                    document.getElementById('edit-student-code-hidden').value = '';
                    document.getElementById('admin-single-student-name').value = '';
                    document.getElementById('admin-single-student-code').value = '';
                    document.getElementById('admin-single-student-code').disabled = false;
                    document.getElementById('save-single-student-label').innerText = 'Зберегти учня';
                }
            } else {
                const opening = bulkBox.classList.contains('hidden');
                bulkBox.classList.toggle('hidden', !opening);
                singleBox.classList.add('hidden');
                bulkBtn.classList.toggle('bg-teal-600', opening);
                bulkBtn.classList.toggle('text-white', opening);
                singleBtn.classList.remove('bg-teal-600', 'text-white');
            }
        }

        function closeAdminStudentAddForms() {
            document.getElementById('admin-single-student-box').classList.add('hidden');
            document.getElementById('admin-bulk-student-box').classList.add('hidden');
            document.getElementById('btn-open-single-student-form').classList.remove('bg-teal-600', 'text-white');
            document.getElementById('btn-open-bulk-student-form').classList.remove('bg-teal-600', 'text-white');
            document.getElementById('edit-student-code-hidden').value = '';
            document.getElementById('admin-single-student-code').disabled = false;
        }

        async function saveAdminSingleStudent() {
            const cls = document.getElementById('admin-shared-student-class').value.trim();
            const editCode = document.getElementById('edit-student-code-hidden').value.trim();
            const name = document.getElementById('admin-single-student-name').value.trim();
            const customCode = document.getElementById('admin-single-student-code').value.trim().toUpperCase();

            if (!cls) {
                alert('Оберіть клас зі списку (або спершу створіть клас у вкладці «2. Класи»).');
                return;
            }
            if (!name) {
                alert('Введіть прізвище та ім’я учня.');
                return;
            }

            const code = editCode || customCode || generateRandomCode('UA');
            await window.upsertStudentAccount({ studentId: code, name, group: cls });
            closeAdminStudentAddForms();
            showAdminFeedback(`Учня «${name}» (${cls}, код: ${code}) збережено.`);
        }

        async function saveAdminBulkStudents() {
            const cls = document.getElementById('admin-shared-student-class').value.trim();
            const rawLines = document.getElementById('admin-bulk-students-textarea').value || '';
            if (!cls) {
                alert('Оберіть клас зі списку.');
                return;
            }
            const names = rawLines.split('\n').map(l => l.trim()).filter(Boolean);
            if (names.length === 0) {
                alert('Вставте хоча б одне прізвище та ім’я учня.');
                return;
            }

            for (const name of names) {
                const code = generateRandomCode('UA');
                await window.upsertStudentAccount({ studentId: code, name, group: cls });
            }
            document.getElementById('admin-bulk-students-textarea').value = '';
            closeAdminStudentAddForms();
            showAdminFeedback(`До класу «${cls}» успішно додано учнів: ${names.length}.`);
        }

        function startEditAdminStudent(code) {
            const st = (window.allStudentsCache || []).find(s => (s.studentId || s.id) === code);
            if (!st) return;
            const singleBox = document.getElementById('admin-single-student-box');
            const bulkBox = document.getElementById('admin-bulk-student-box');
            bulkBox.classList.add('hidden');
            singleBox.classList.remove('hidden');

            if (st.group) {
                selectAdminSharedClass(st.group);
            }
            document.getElementById('edit-student-code-hidden').value = code;
            document.getElementById('admin-single-student-name').value = st.name || '';
            document.getElementById('admin-single-student-code').value = code;
            document.getElementById('admin-single-student-code').disabled = true;
            document.getElementById('save-single-student-label').innerText = 'Оновити учня';
        }

        async function deleteAdminStudent(code) {
            if (!confirm('Видалити цього учня з реєстру?')) return;
            await window.removeStudentAccount(code);
            showAdminFeedback('Запис учня видалено.');
        }

        window.renderAdminAllStudentsTable = function() {
            const tbody = document.getElementById('admin-all-students-tbody');
            if (!tbody) return;
            syncAdminClassDropdowns();

            const query = (document.getElementById('admin-students-search-input')?.value || '').trim().toLowerCase();
            const classFilter = (window.adminSelectedClassFilter || '').trim();

            let list = [...(window.allStudentsCache || [])];
            if (classFilter) {
                list = list.filter(s => (s.group || '').trim() === classFilter);
            }
            if (query) {
                list = list.filter(s =>
                    (s.name || '').toLowerCase().includes(query) ||
                    (s.studentId || s.id || '').toLowerCase().includes(query)
                );
            }

            list.sort((a, b) => (a.group || '').localeCompare(b.group || '', 'uk') || (a.name || '').localeCompare(b.name || '', 'uk'));

            if (list.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="py-6 px-4 text-center text-slate-400">Учнів за обраними критеріями не знайдено.</td></tr>`;
                return;
            }

            tbody.innerHTML = list.map(st => {
                const code = (st.studentId || st.id || '').toUpperCase();
                const completedCount = Array.isArray(st.completedItems) ? st.completedItems.length : 0;
                const pct = Math.round((completedCount / allCourseItems.length) * 100);
                return `
                    <tr class="hover:bg-slate-50">
                        <td class="py-3 px-4 font-bold text-slate-900">${escapeHtml(st.name)}</td>
                        <td class="py-3 px-4 font-semibold text-slate-700">${escapeHtml(st.group || '—')}</td>
                        <td class="py-3 px-4">
                            <span class="font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">${escapeHtml(code)}</span>
                            <button onclick="copyTextToClipboard('${escapeHtml(code)}')" class="ml-1 text-slate-400 hover:text-teal-600" title="Копіювати код">
                                <i data-lucide="copy" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                        <td class="py-3 px-4 font-bold text-teal-700">${pct}%</td>
                        <td class="py-3 px-4 text-right space-x-1">
                            <button onclick="startEditAdminStudent('${escapeHtml(code)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50" title="Редагувати дані учня">
                                <i data-lucide="pencil" class="w-3.5 h-3.5 inline"></i>
                            </button>
                            <button onclick="deleteAdminStudent('${escapeHtml(code)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50" title="Видалити учня">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            if (window.lucide) lucide.createIcons();
        };

        // =====================================================================
        // TEACHER & LEAD TEACHER JOURNAL ("МОЇ КЛАСИ")
        // =====================================================================
        function getAssignedClassesForCurrentTeacher() {
            const all = getAllKnownClasses();
            if (isLeadTeacher) {
                return all.filter(c => c.teacherCode === 'LEAD-TEACHER');
            }
            return all.filter(c => (c.teacherCode || '').toUpperCase() === (activeTeacherCode || '').toUpperCase());
        }

        function openMyClassesModal() {
            if (!isTeacherMode) return;
            const modal = document.getElementById('my-classes-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            backToMyClassesList();
            window.renderMyClassesUI();
        }

        function closeMyClassesModal() {
            const modal = document.getElementById('my-classes-modal');
            if (!modal) return;
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function backToMyClassesList() {
            selectedJournalClassName = '';
            activeGradingStudentCode = '';
            document.getElementById('my-classes-list-view').classList.remove('hidden');
            document.getElementById('my-class-journal-view').classList.add('hidden');
            document.getElementById('journal-student-grading-panel').classList.add('hidden');
            window.renderMyClassesUI();
        }

        window.renderMyClassesUI = function() {
            if (!isTeacherMode) return;
            if (!selectedJournalClassName) {
                const grid = document.getElementById('my-classes-cards-grid');
                if (!grid) return;
                const myClasses = getAssignedClassesForCurrentTeacher();

                if (myClasses.length === 0) {
                    grid.innerHTML = `
                        <div class="col-span-full p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-2">
                            <p class="text-sm font-bold text-slate-800">За вами ще не закріплено жодного класу</p>
                            <p class="text-xs text-slate-500">${isLeadTeacher ? 'Створіть клас у розділі «Всі класи» → «2. Класи» та призначте себе вчителем класу.' : 'Зверніться до головного вчителя для закріплення класу за вашим обліковим записом.'}</p>
                        </div>
                    `;
                    return;
                }

                grid.innerHTML = myClasses.map(cls => {
                    const students = (window.allStudentsCache || []).filter(s => (s.group || '').trim() === cls.name);
                    const avgProgress = students.length
                        ? Math.round(students.reduce((acc, s) => acc + ((Array.isArray(s.completedItems) ? s.completedItems.length : 0) / allCourseItems.length) * 100, 0) / students.length)
                        : 0;

                    return `
                        <div onclick="openJournalForClass('${escapeHtml(cls.name)}')" class="p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between gap-4">
                            <div>
                                <div class="flex items-center justify-between mb-2">
                                    <span class="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 text-xs font-extrabold">Клас ${escapeHtml(cls.name)}</span>
                                    <span class="text-xs font-bold text-slate-500">${students.length} учн.</span>
                                </div>
                                <p class="text-xs text-slate-600 font-medium">Вчитель: <strong class="text-slate-800">${escapeHtml(activeTeacherName)}</strong></p>
                            </div>
                            <div>
                                <div class="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                                    <span>Середній прогрес класу</span>
                                    <span class="text-teal-700">${avgProgress}%</span>
                                </div>
                                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-teal-600 rounded-full" style="width: ${avgProgress}%"></div>
                                </div>
                                <div class="mt-3 text-xs font-extrabold text-teal-700 flex items-center justify-end gap-1">
                                    <span>Відкрити журнал класу</span>
                                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
                if (window.lucide) lucide.createIcons();
            } else {
                renderSelectedJournalClassTable();
            }
        };

        function openJournalForClass(className) {
            selectedJournalClassName = className;
            activeGradingStudentCode = '';
            document.getElementById('my-classes-list-view').classList.add('hidden');
            document.getElementById('my-class-journal-view').classList.remove('hidden');
            document.getElementById('journal-student-grading-panel').classList.add('hidden');
            document.getElementById('journal-active-class-title').innerText = `Журнал класу: ${className}`;
            document.getElementById('journal-active-class-teacher').innerText = `Вчитель: ${activeTeacherName}`;
            closeJournalStudentForm();
            renderSelectedJournalClassTable();
        }

        function toggleJournalStudentForm() {
            const box = document.getElementById('journal-student-editor-box');
            const isHidden = box.classList.contains('hidden');
            if (isHidden) {
                document.getElementById('journal-edit-student-code').value = '';
                document.getElementById('journal-student-name-input').value = '';
                document.getElementById('journal-student-code-input').value = '';
                document.getElementById('journal-student-code-input').disabled = false;
                box.classList.remove('hidden');
            } else {
                box.classList.add('hidden');
            }
        }

        function closeJournalStudentForm() {
            document.getElementById('journal-student-editor-box').classList.add('hidden');
            document.getElementById('journal-edit-student-code').value = '';
            document.getElementById('journal-student-code-input').disabled = false;
        }

        function startEditJournalStudent(code) {
            const st = (window.allStudentsCache || []).find(s => (s.studentId || s.id) === code);
            if (!st) return;
            document.getElementById('journal-edit-student-code').value = code;
            document.getElementById('journal-student-name-input').value = st.name || '';
            document.getElementById('journal-student-code-input').value = code;
            document.getElementById('journal-student-code-input').disabled = true;
            document.getElementById('journal-student-editor-box').classList.remove('hidden');
        }

        async function saveJournalClassStudent() {
            if (!selectedJournalClassName) return;
            const editCode = document.getElementById('journal-edit-student-code').value.trim();
            const name = document.getElementById('journal-student-name-input').value.trim();
            const customCode = document.getElementById('journal-student-code-input').value.trim().toUpperCase();

            if (!name) {
                alert('Введіть ПІБ учня.');
                return;
            }
            const code = editCode || customCode || generateRandomCode('UA');
            await window.upsertStudentAccount({ studentId: code, name, group: selectedJournalClassName });
            closeJournalStudentForm();
            renderSelectedJournalClassTable();
        }

        function renderSelectedJournalClassTable() {
            const tbody = document.getElementById('journal-class-students-tbody');
            if (!tbody || !selectedJournalClassName) return;

            const students = (window.allStudentsCache || [])
                .filter(s => (s.group || '').trim() === selectedJournalClassName)
                .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'uk'));

            if (students.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" class="py-6 px-4 text-center text-slate-400">У цьому класі ще немає учнів. Натисніть «Додати / редагувати учня» вище.</td></tr>`;
                return;
            }

            tbody.innerHTML = students.map(st => {
                const code = (st.studentId || st.id || '').toUpperCase();
                const completedCount = Array.isArray(st.completedItems) ? st.completedItems.length : 0;
                const pct = Math.round((completedCount / allCourseItems.length) * 100);
                const gradeVals = Object.values(st.gradesMap || {}).map(Number).filter(n => !isNaN(n) && n > 0);
                const avg = gradeVals.length ? (gradeVals.reduce((a, b) => a + b, 0) / gradeVals.length).toFixed(1) : '—';
                const isSelectedForGrading = activeGradingStudentCode === code;

                return `
                    <tr class="${isSelectedForGrading ? 'bg-teal-50/70' : 'hover:bg-slate-50'}">
                        <td class="py-3 px-4 font-bold text-slate-900">${escapeHtml(st.name)}</td>
                        <td class="py-3 px-4 font-mono font-bold text-teal-800">${escapeHtml(code)}</td>
                        <td class="py-3 px-4">
                            <div class="flex items-center gap-2">
                                <div class="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <div class="h-full bg-teal-600 rounded-full" style="width: ${pct}%"></div>
                                </div>
                                <span class="font-bold text-slate-700">${pct}%</span>
                            </div>
                        </td>
                        <td class="py-3 px-4 font-extrabold text-amber-700">${avg} / 12</td>
                        <td class="py-3 px-4 text-right space-x-1.5">
                            <button onclick="openStudentGradingPanel('${escapeHtml(code)}')" class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-[11px] inline-flex items-center gap-1">
                                <i data-lucide="award" class="w-3.5 h-3.5"></i>
                                <span>Оцінити роботи</span>
                            </button>
                            <button onclick="startEditJournalStudent('${escapeHtml(code)}')" class="p-1.5 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-teal-50" title="Редагувати дані учня">
                                <i data-lucide="pencil" class="w-3.5 h-3.5 inline"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            if (activeGradingStudentCode) {
                renderStudentGradingItems(activeGradingStudentCode);
            }
            if (window.lucide) lucide.createIcons();
        }

        function openStudentGradingPanel(code) {
            activeGradingStudentCode = code;
            const panel = document.getElementById('journal-student-grading-panel');
            panel.classList.remove('hidden');
            renderSelectedJournalClassTable();
            panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function closeGradingPanel() {
            activeGradingStudentCode = '';
            document.getElementById('journal-student-grading-panel').classList.add('hidden');
            renderSelectedJournalClassTable();
        }

        function renderStudentGradingItems(code) {
            const st = (window.allStudentsCache || []).find(s => (s.studentId || s.id) === code);
            const grid = document.getElementById('grading-items-grid');
            const header = document.getElementById('grading-student-header');
            if (!st || !grid || !header) return;

            header.innerText = `Оцінювання робіт: ${st.name} [${code}] — Клас ${st.group || selectedJournalClassName}`;
            const completedSet = new Set(Array.isArray(st.completedItems) ? st.completedItems : []);
            const savedMap = st.savedCodeMap || {};
            const gradesMap = st.gradesMap || {};

            grid.innerHTML = allCourseItems.map(item => {
                const hasSavedCode = Boolean(savedMap[item.key]);
                const isDone = completedSet.has(item.key);
                const currentGrade = gradesMap[item.key] !== undefined ? String(gradesMap[item.key]) : '';
                const isProject = item.type === 'miniproject' || item.type === 'finalproject';

                let optionsHtml = `<option value="">—</option>`;
                for (let g = 12; g >= 1; g--) {
                    optionsHtml += `<option value="${g}" ${currentGrade === String(g) ? 'selected' : ''}>${g} балів</option>`;
                }

                return `
                    <div class="p-3 rounded-xl border ${isProject ? 'bg-amber-50/70 border-amber-200' : 'bg-white border-slate-200'} flex flex-col justify-between gap-2.5">
                        <div>
                            <div class="flex items-center justify-between gap-1 mb-1">
                                <span class="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${isProject ? 'bg-amber-200 text-amber-950' : 'bg-slate-100 text-slate-600'}">${escapeHtml(item.badge)}</span>
                                <span class="text-[10px] font-bold ${isDone ? 'text-teal-600' : 'text-slate-400'}">${isDone ? '✓ Пройдено' : 'У процесі'}</span>
                            </div>
                            <div class="text-xs font-bold text-slate-800 leading-snug line-clamp-2">${escapeHtml(item.title)}</div>
                        </div>

                        <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                            <button onclick="inspectStudentWorkInSandbox('${escapeHtml(code)}', '${escapeHtml(item.key)}')" class="px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 ${hasSavedCode ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">
                                <i data-lucide="code" class="w-3 h-3"></i>
                                <span>${hasSavedCode ? 'Відкрити код' : 'Без коду'}</span>
                            </button>

                            <select onchange="handleJournalGradeChange('${escapeHtml(code)}', '${escapeHtml(item.key)}', this.value)" 
                                    class="bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs font-extrabold text-teal-900 focus:border-teal-600 focus:outline-none">
                                ${optionsHtml}
                            </select>
                        </div>
                    </div>
                `;
            }).join('');

            if (window.lucide) lucide.createIcons();
        }

        async function handleJournalGradeChange(studentCode, itemKey, val) {
            await window.saveGradeForStudentItem(studentCode, itemKey, val);
            renderSelectedJournalClassTable();
        }

        function inspectStudentWorkInSandbox(studentCode, itemKey) {
            const st = (window.allStudentsCache || []).find(s => (s.studentId || s.id) === studentCode);
            const item = getItemByKey(itemKey);
            if (!st || !item) return;

            inspectingStudentObj = { studentCode, studentName: st.name, itemKey };
            closeMyClassesModal();
            selectItem(itemKey);

            const savedCode = (st.savedCodeMap || {})[itemKey];
            setEditorCode(savedCode !== undefined ? savedCode : item.code);
            runCode();

            const banner = document.getElementById('teacher-inspect-banner');
            banner.classList.remove('hidden');
            document.getElementById('teacher-inspect-student-title').innerText = `Перевірка роботи: ${st.name} [${studentCode}]`;
            document.getElementById('teacher-inspect-meta').innerText = savedCode
                ? `Завантажено збережений учнем код для «${item.title}».`
                : `Учень ще не натискав «Зберегти роботу» — показано стартовий шаблон.`;

            const existingGrade = (st.gradesMap || {})[itemKey];
            document.getElementById('teacher-quick-grade-select').value = existingGrade !== undefined ? String(existingGrade) : '';
        }

        async function confirmInspectStudentGrade() {
            if (!inspectingStudentObj) return;
            const val = document.getElementById('teacher-quick-grade-select').value;
            await window.saveGradeForStudentItem(inspectingStudentObj.studentCode, inspectingStudentObj.itemKey, val);
            alert(`Оцінку (${val || 'знято'}) підтверджено для учня ${inspectingStudentObj.studentName}!`);
        }

        function exitTeacherInspectMode() {
            inspectingStudentObj = null;
            document.getElementById('teacher-inspect-banner').classList.add('hidden');
            selectItem(window.currentItemKey);
        }

        // =====================================================================
        // UTILITIES & GLOBAL CLICK HANDLERS
        // =====================================================================
        function closeAllCustomDropdowns() {
            const menus = [
                'lead-class-teacher-menu',
                'admin-shared-class-dropdown-menu',
                'admin-filter-class-menu'
            ];
            menus.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add('hidden');
            });
        }

        document.addEventListener('click', () => {
            closeAllCustomDropdowns();
        });

        function copyTextToClipboard(text) {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
                } else {
                    fallbackCopyText(text);
                }
            } catch (e) {
                fallbackCopyText(text);
            }
            showAdminFeedback(`Код «${text}» скопійовано у буфер обміну.`);
        }

        function fallbackCopyText(text) {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            textArea.style.top = '0';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
            } catch (err) {}
            document.body.removeChild(textArea);
        }

        window.onload = function() {
            if (window.lucide) lucide.createIcons();
            applyRoleUIState();
            initCodeEditor();
            renderSidebar();
            selectItem('topic-1');

            // Sidebar toggle: mobile = slide overlay, desktop = collapse/expand
            const sidebar = document.getElementById('sidebar');
            const toggleSidebarBtn = document.getElementById('toggle-sidebar');
            const closeSidebarBtn = document.getElementById('close-sidebar');
            function isDesktopLayout() { return window.matchMedia('(min-width: 1024px)').matches; }
            function setSidebarCollapsed(collapsed) {
                if (!sidebar) return;
                if (isDesktopLayout()) {
                    sidebar.classList.toggle('desktop-collapsed', collapsed);
                    sidebar.classList.remove('-translate-x-full');
                } else {
                    sidebar.classList.toggle('-translate-x-full', collapsed);
                    sidebar.classList.remove('desktop-collapsed');
                }
                localStorage.setItem('sidebar_collapsed_teal', collapsed ? '1' : '0');
                updateSidebarToggleVisibility();
            }
            function updateSidebarToggleVisibility() {
                if (!toggleSidebarBtn) return;
                const hideOnDesktop = isDesktopLayout() && sidebar && !sidebar.classList.contains('desktop-collapsed');
                toggleSidebarBtn.style.display = hideOnDesktop ? 'none' : '';
            }
            function toggleSidebar() {
                if (isDesktopLayout()) setSidebarCollapsed(!sidebar.classList.contains('desktop-collapsed'));
                else setSidebarCollapsed(!sidebar.classList.contains('-translate-x-full'));
            }
            toggleSidebarBtn.onclick = toggleSidebar;
            closeSidebarBtn.onclick = () => setSidebarCollapsed(true);
            const savedSidebarCollapsed = localStorage.getItem('sidebar_collapsed_teal');
            if (savedSidebarCollapsed === '1') {
                if (isDesktopLayout()) sidebar.classList.add('desktop-collapsed');
                else sidebar.classList.add('-translate-x-full');
            }
            updateSidebarToggleVisibility();
            window.addEventListener('resize', () => {
                if (isDesktopLayout()) {
                    sidebar.classList.remove('-translate-x-full');
                    if (localStorage.getItem('sidebar_collapsed_teal') === '1') sidebar.classList.add('desktop-collapsed');
                } else {
                    sidebar.classList.remove('desktop-collapsed');
                    if (sidebar.classList.contains('-translate-x-full')) sidebar.classList.add('-translate-x-full');
                }
                updateSidebarToggleVisibility();
            });

            // Workspace resizer (lesson pane / sandbox pane width)
            const workspaceSplit = document.getElementById('workspace-split');
            const workspaceResizer = document.getElementById('workspace-resizer');
            function applyWorkspaceSplit(percent) {
                if (!workspaceSplit) return;
                const clamped = Math.min(70, Math.max(30, percent));
                workspaceSplit.style.setProperty('--lesson-pane-width', clamped + '%');
                localStorage.setItem('workspace_lesson_width_pct', String(clamped));
            }
            const savedSplit = parseFloat(localStorage.getItem('workspace_lesson_width_pct') || '50');
            if (!isNaN(savedSplit)) applyWorkspaceSplit(savedSplit);
            let resizingWorkspace = false;
            function startWorkspaceResize(e) {
                if (!isDesktopLayout() || !workspaceResizer) return;
                resizingWorkspace = true;
                workspaceResizer.classList.add('dragging');
                document.body.classList.add('resizing-workspace');
                if (workspaceResizer.setPointerCapture && e.pointerId !== undefined) { try { workspaceResizer.setPointerCapture(e.pointerId); } catch (_) {} }
                e.preventDefault();
            }
            function moveWorkspaceResize(e) {
                if (!resizingWorkspace || !workspaceSplit) return;
                const rect = workspaceSplit.getBoundingClientRect();
                if (!rect.width) return;
                applyWorkspaceSplit(((e.clientX - rect.left) / rect.width) * 100);
            }
            function stopWorkspaceResize() {
                if (!resizingWorkspace) return;
                resizingWorkspace = false;
                workspaceResizer?.classList.remove('dragging');
                document.body.classList.remove('resizing-workspace');
            }
            workspaceResizer?.addEventListener('pointerdown', startWorkspaceResize);
            window.addEventListener('pointermove', moveWorkspaceResize);
            window.addEventListener('pointerup', stopWorkspaceResize);
            window.addEventListener('pointercancel', stopWorkspaceResize);

            document.getElementById('run-code-btn').onclick = runCode;

            document.getElementById('reset-code-btn').onclick = () => {
                const item = getItemByKey(window.currentItemKey);
                if (item) {
                    setEditorCode(item.code);
                    runCode();
                }
            };

            document.getElementById('clear-code-btn').onclick = () => {
                setEditorCode('');
                document.getElementById('canvas-container').innerHTML = '';
                document.getElementById('console-output').innerHTML = `<i data-lucide="info" class="w-3.5 h-3.5 text-slate-400"></i><span>Полотно та редактор очищено.</span>`;
                if (window.lucide) lucide.createIcons();
            };

            document.getElementById('prev-topic-btn').onclick = () => {
                const idx = allCourseItems.findIndex(it => it.key === window.currentItemKey);
                if (idx > 0) selectItem(allCourseItems[idx - 1].key);
            };
            document.getElementById('next-topic-btn').onclick = () => {
                const idx = allCourseItems.findIndex(it => it.key === window.currentItemKey);
                if (idx >= 0 && idx < allCourseItems.length - 1) selectItem(allCourseItems[idx + 1].key);
            };

            document.getElementById('topic-completed-checkbox').onchange = async (e) => {
                if (e.target.checked) {
                    window.completedItems.add(window.currentItemKey);
                } else {
                    window.completedItems.delete(window.currentItemKey);
                }
                renderSidebar();
                if (window.studentProfile.id) {
                    await window.syncStudentProgressToCloud();
                }
            };

            document.getElementById('search-input').oninput = (e) => {
                const query = e.target.value.toLowerCase();
                const buttons = document.querySelectorAll('#modules-list button');
                buttons.forEach(btn => {
                    const text = btn.innerText.toLowerCase();
                    btn.style.display = text.includes(query) ? 'flex' : 'none';
                });
            };
        };
