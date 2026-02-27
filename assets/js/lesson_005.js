// Функции
sayHello();

function sayHello() {
    console.log("Привет")
}

sayHello();

function sayHi(message = "Очень и очень плохое слово") {
    console.log(message);
}

sayHi("Плохое слово");
sayHi("Очень плохое слово");
sayHi();

function summaNumber(a, b) {
    return a + b;
}
let summa = summaNumber(3, 5);
console.log(summa);
summa = summaNumber(3);
console.log(summa);

let age = +prompt("Сколько тебе лет?");
function checkAge(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}
let result = ( checkAge(age) ) ? "Ого-го, да ты ебаный выродок!" : "Пиздюк мелкий";
console.log( result );