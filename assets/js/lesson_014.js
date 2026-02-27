let opozdun = {
    surname: "Мойко",
    name: "Егор",
    age: 17,
}

console.log( "Все свойства объекта: " + Object.keys(opozdun) );
console.log( "Все значения объекта: " + Object.values(opozdun) );
console.log( "Все пары в формате [ключ, значение]: " + Object.entries(opozdun) );

let prices = {
    banana: 1,
    orange: 2,
    meat: 4,
};

let doublePrices = Object.fromEntries(
    // Преобразовать в массив, затем map, затем fromEntries (обратно в объект)
    Object.entries(prices).map(([key, value]) => [key, value * 2])
);

alert(doublePrices.meat);

let salaries = {
    "John": 100,
    "Pete": 300,
    "Mary": 250
};

function sumSalaries(salaries) {
    let sum = 0;
    for (let value of Object.values(salaries)) {
        sum += value;
    }
    return sum;
}

alert(sumSalaries(salaries));

//

let user = {
    name: 'John',
    age: 30,
}
function count(obj) {
    return Object.keys(obj).length;
}
alert( count(user) );

// Деструктуризация массива
let arr = ["Станислав", "Егор", "Сергей", "Данил"];
let [name1, name2, name3, name4] = arr;
console.log( name1 ); // Станислав
console.log( name4 ); // Данил

let fruits = ["Яблоки", "Апельсины", "Сливы"];
let [apple, , plum] = fruits;
console.log( apple );
console.log(plum);

let [a, b, c] = "abc";
let [one, two, three] = new Set([1, 2, 3]);

let student = {}
[student.surname, student.name] = "Ермолин Лев".split(' ')
console.log( student );

// Деструктуризация с циклом
for (let [key, value] of Object.entries(student)) {
    console.log( `${key}: ${value}` );
}

// Обмен значений переменных. Старый вариант
let a1 = 10;
let b1 = 50;
let c1 = a1; // 1-
a1 = b1; // 50
b1 = c1; // 10
// Обмен значений переменных. Новый вариант
let surname = "Александр"
let name = "Терентьев"
[surname, name] = [name, surname];
console.log( surname ); // Уляхин
console.log( name ); // Василий

// При деструктуризации остаточные параметры опускаются
let params = ["Параметр 1", "Параметр 2", "Параметр 3", "Параметр 4", "Параметр 5"]
// param1 = Параметр 1, param2 = Параметр 2, все остальные значения опускаются
let [param1, param2] = params;
// Остаточные значения собираем в массив
let [p1, p2, ...remainder] = params;
console.log( remainder );

// Значение по умолчанию при деструктуризации
let [price = 10000, year = 2026] = [5000];
console.log( price ); // 5000
console.log( year ); // 2026

// Деструктуризации объекта
let cat = {
    color: "Оранжевый",
    breed: "Британец",
    colorEye: "Красный",
}
let {color, breed, colorEye} = cat;
console.log( color );
console.log( breed );
console.log( colorEye );
