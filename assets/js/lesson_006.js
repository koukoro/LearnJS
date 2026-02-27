// Function Expression

let sayHi = function () {
    console.log("Привет");
};
sayHi();

let summa = function (a, b) {
    return a + b
};
console.log( summa(a, 7) );

// Стрелочные функции
let sum1 = function (a, b) {
    return a + b;
}
let sum2 = (a,b) => a + b;

let sayHello = () => console.log("Привет");
sayHello();

let age = +prompt("Сколько тебе лет?", 0);

let welcome = (age < 18) ? () => console.log("Фу, сын шлюхи!") : () => console.log("Нифигы, да ты пенсия пиздец!");
welcome();