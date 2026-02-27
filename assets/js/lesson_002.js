// Модальное окно
alert("Вывод модального окна, которое останавливает выполнения скриптов, пока не нажата кнопка OK");

// Данные введенные пользователем записываем в переменную.
// Возвращает напечатанный в поле ввода текст или null, если была нажата кнопка «Отмена» или Esc с клавиатуры.
let name = prompt("Как тебя зовут?", "Значение по умолчанию, которое записано в поле ввода");
console.log( name );

let age = prompt("Сколько тебе лет?", '');
console.log( age );

// Функция confirm отображает модальное окно с текстом вопроса question и двумя кнопками: OK и Отмена.
// Возвращает true, если нажата OK, и false, если нажата кнопка «Отмена» или Esc с клавиатуры.
let isStudent = confirm("Вы являетесь студентом?");
console.log( isStudent );

// Строковое преобразование
console.log("Строковое преобразование:");
let value_01 = true;
console.log( typeof value_01 );
value_01 = String(value_01);
console.log( typeof value_01 );

// Численное преобразование
/*  Значение        -> Преобразуется в ...
    undefined       -> NaN
    null            -> 0
    true / false    -> 1 / 0
    string          -> Пробелы, табуляция, знак новой строки и т.п по краям обрезаются
                       Если остается пустая строка, то получаем 0
                       Если не пустая, считывается число, при ошибке NaN
*/
console.log("Численное преобразование:");
let value_02 = "123";
console.log( typeof value_02 );
value_02 = Number(value_02);
console.log( typeof value_02 , value_02);

// Логическое преобразование
// 0, null, undefined, NaN, "" (пустое значение) -> false, все остальное в true.
// Заметим, что строка с нулём "0" — это true
console.log("Логическое преобразование:");
console.log( Boolean(1) );          // true
console.log( Boolean(0) );          // false
console.log( Boolean(123) );        // true
console.log( Boolean("Привет") );   // true
console.log( Boolean("") );         // false
console.log( Boolean(" ") );        // true
console.log( Boolean(null) );       // false
console.log( Boolean("0") );        // true
console.log( Boolean("0") );        // true
console.log( Boolean(undefined) );  // false
console.log( Boolean(NaN) );              // false

// Унарная операция
let value_03 = 1;
console.log( value_03++ );
console.log( ++value_03 );
// Унарный + это то же самое, что и оператор Number().
console.log( +"123" );
console.log( +"167" + +"325");
console.log( "Привет"+"123" ); // Если слева или справа есть текст, то происходит склейка строк
console.log( "Привет"+ 123 ); // Если слева или справа есть текст, то происходит склейка строк

// Бинарная операция
console.log("Базовые математические операторы");
console.log( 7 + 5 );   // Сложение
console.log( 7 - 5 );   // Вычитание
console.log( 7 * 5 );   // Умножение
console.log( 7 / 5 );   // Деление
console.log( 7 % 5 );   // Остаток от деления
console.log( 7 ** 5 );  // Возведение в степень

// Присваивание по цепочке (справа на лево)
let a = 1;
let b = 20;
let c = 3 - (a = b - 1);
console.log( c );
console.log( a = c = b = c + 1 );

// Сокращенная арифметическая запись
let n = 0;

n = n + 25;
n += 25 // то же самое, что и n = n + 25;

n = n * 5;
n *= 5; // то же самое, что и n = n * 5;

n = n ** 2;
n **= 2; // то же самое, что и n = n ** 2;

// Оператор запятая
let d = (1 + 2, 3 + 4);
console.log( d ); // 7 (результат вычисления 3 + 4)

let e;
e =  1 + 2, 3 + 4;
console.log( e ); // 3 (результат вычисления 1 + 2)

// Все операторы сравнения возвращают значение логического типа:
// true – означает «да», «верно», «истина».
// false – означает «нет», «неверно», «ложь».
console.log( "Операторы сравнения" );
console.log( 3 > 7 ); // false
console.log( 'Коты' > 'Кода' ); //  true
// == - это сравнение по значению.
// === - это сравнение по типу, а затем по значению (строгое сравнение).
console.log( true == 1); // true
console.log( true === 1); // false

console.log("Занимательные факты");
console.log( null === undefined); //false
console.log( null == undefined);  //true
console.log("Занимательные факты 2");
console.log( null > 0); // false
console.log( null == 0); // false
console.log( null >= 0); // true
console.log("Занимательные факты 3");
console.log( undefined > 0); // false
console.log( undefined < 0); // false
console.log( undefined == 0); // false
