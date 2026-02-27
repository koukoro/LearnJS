// Условный оператор
let age = prompt("Сколько тебе лет?", 0);

if ( age >= 18) {
    console.log("Ого-го, да ты взрослый!");
} else {
    console.log("Фу-уу, сопляк!");
}

// Условный (тернарный) оператор "?"
let result = ( age >= 18) ? "Ого-го, да ты взрослый малый!" : "Фу-уу, какой же ты сопляк!" ;
console.log( result );

// Несколько условий: «else if»
let year = prompt('В каком году была опубликована спецификация ECMAScript-2015?', '');

if (year < 2015) {
    console.log("Это слишком рано...");
} else if (year > 2015) {
    console.log("Это поздновато");
} else {
    console.log("Верно!");
}

// Несколько операторов „?“
let message = (age < 3) ? 'Здравствуй, малыш!' :
    (age < 18) ? 'Привет!' :
        (age < 100) ? 'Здравствуйте!' :
            'Какой необычный возраст!';
/*
    if (age < 3) {
        console.log("Здравствуй, малыш!");
    } else if (age < 18) {
        console.log("Привет");
    } else if (age < 100) {
        console.log("Здравствуйте!");
    } else {
        console.log("Какой необычный возраст!");
    }
*/

// Логический оператор - дизъюнкция || (или)
// Истинно, если истинен хотя бы один из операндов
let r = (3 > 8) || (7 > 5)
console.log( r ); // true
if ((6 < 8) || ( 5 > 4)) {
    console.log("Истинно");
}

// Логический оператор - конъюнкция && (и)
// Истинно, если истинны оба операнда
let k = (3 > 8) && (7 > 5)
console.log( k ); // false
if ((6 < 8) && ( 5 > 4)) {
    console.log("Истинно");
}

// Логический оператор - инверсия ! (не)
// Истинно, если операнд был ложен
let l = !((3 > 8) && (7 > 5))
console.log( l ); // true
if ((6 < 8) && !( 5 > 4)) {
    console.log("Истинно");
} else {
    console.log("Ложно");
}

// Конструкция "switch"
// Ставим + перед prompt, чтобы строка введенная пользователем преобразовалась в число
let day = +prompt("Введите номер дня недели (от 1 до 7)", 1);
switch (day) {
    case 1: console.log("Понедельник"); break;
    case 2: console.log("Вторник"); break;
    case 3: console.log("Среда"); break;
    case 4: console.log("Четверг"); break;
    case 5: console.log("Пятница"); break;
    case 6: console.log("Суббота"); break;
    case 7: console.log("Воскресенье"); break;
    default: console.log("Ты фигню ввел...!!!"); break;
}


