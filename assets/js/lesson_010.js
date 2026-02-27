// Методы примитивов
console.log (typeof 0);
//console.log (typeof new Number(0);

//let zero = new Number(0);

/*if (zero) {
    console.log ("Привет");
}*/

console.log("zero");

// let one = BigInt(1000.5);
// console.log(one);

let two = 1000000000;
two = 1_000_000_000;
two = 1e9; // = (1 * 10 в степени 9)
two = 2.67e-2; // 0.0267
two = 256.489e4; // 256489.0
console.log(two.toString());

// Округление
let three = 3.45;
let fourth = -3.45;
// Округление в меньшую сторону
console.log(Math.floor(three)); // 3
console.log(Math.floor(fourth)); // -4

// Округление в большую сторону
console.log(Math.ceil(three)); // 4
console.log(Math.ceil(fourth)); // -3

// Округление до ближайшего целого
console.log(Math.round(three)); // 3
console.log(Math.round(3.5)); // 4

// Удаление дробной части
console.log(Math.trunc(three)); // 3
console.log(Math.trunc(fourth)); // -3

// Округлим число до двух знаков после запятой
let a = 1.23456;
console.log( Math.round(a * 100 / 100) );
// Округляет число до n знаков после запятой
console.log (a.toFixed(3));
console.log ( typeof a.toFixed(3));

console.log( 1e500 );

// Не точность вычислений
console.log ( 0.1 + 0.2 == 0.3);
console.log ( 0.1 + 0.2 );
console.log ( 9999999999999999999999 );

// Проверка на бесконечность и пустоту
console.log ( isFinite(1e300)); // если число не бесконечность - true, если бесконечность - false
console.log ( isNaN(NaN) ); // если NaN - true


// Преобразование
console.log( parseInt('123'));
console.log( parseFloat('12.34.5px'));
console.log( parseFloat('a12.34.5px'));

// Случайное значение от 0 (вкл) до 1 (не вкл)
console.log( Math.random() );
console.log( Math.round( Math.random() * 1000 ) );

// Мин и Макс
console.log( Math.min(3, 5, 7, 1, 0)); // 0
console.log( Math.max(3, 5, 7, 1, 0)); // 7

// Возведение в степень
console.log( Math.pow(2, 10) );
console.log( Math.pow(16, 1/2) );

// Строки
let a1 = 'Привет';
let a2 = "Привет";
let a3 = `Привет \n ${a1}   \' \" \t \~   `;
console.log( a3 );

a1[0] = 'Б'; // только чтение, если обращаемся как к массиву
console.log( a1[0] )

console.log( a1.length )
// Получение символа на n позиции
console.log( a1.at(2)); // и
console.log( a2.at(-2) ); // e
console.log( a2.at(20) ); // NaN

// Методы изменения регистра
console.log( a1.toLowerCase() ); // привет
console.log( a1.toUpperCase() ); // ПРИВЕТ

// Поиск подстроки
console.log( a1.indexOf('ив') ); // позиция вхождения
console.log( a1.includes('ив') ); // true/false

// Получение подстроки
console.log("_____");
console.log( a1.slice(2, 4)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.slice(-4, -2)) //ив
console.log( a1.slice(4, 2)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.slice(2)); // Вывод от 2-го до конца строки
console.log("_____");
console.log( a1.substring(2, 4)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.substring(-4, -2)) //
console.log( a1.substring(4, 2)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.substring(2)); // Вывод от 2-го до конца строки
console.log("_____");
console.log( a1.substr(2, 4)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.substr(-2, -4)) //
console.log( a1.substr(4, 2)) // Вывод от 2-го до 4-го (не вкл) символа
console.log( a1.substr(2)) // Вывод от 2-го до конца строки
console.log("_____");
console.log("П".codePointAt()); // Код символа
console.log("п".codePointAt()); // Код символа
console.log("Привет" > "привет");
console.log("_____");
console.log("H".codePointAt()); // Код символа
console.log("h".codePointAt()); // Код символа
console.log("_____");
console.log("A".codePointAt()); // Код символа
console.log("Я".codePointAt()); // Код символа
console.log("а".codePointAt()); // Код символа
console.log("я".codePointAt()); // Код символа
console.log("Ё".codePointAt()); // Код символа
console.log("ё".codePointAt()); // Код символа
let str = "$120";
function extractCurrencyValue(str) {
    let result = parseInt(str.slice(1));
    return result;
}
console.log(extractCurrencyValue(str));