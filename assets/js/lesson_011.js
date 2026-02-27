// Массивы
// let arr= new Array();
let arr = [];

let fruits = [
    "Яблоко",
    "Апельсин",
    "Ананас",
    "Мандарин",
    "Слива",
];

// Нумерация элементов массива начинается с 0
// Длина массива
console.log( "Длина массива fruits: " + fruits.length + " элемента" );
// Вывод первого массива
console.log("Первый элемент массива fruits: " + fruits[0]);
// Вывод последнего элемента массива
console.log("Последний элемент массива fruits: " + fruits[fruits.length - 1]);
// arr[i] тоже самое, что и arr.at[i], если i >= 0
// если i < = 0, то используя arr.at(i) будем отступать от конца массива
console.log("Последний элемент массива fruits: " + fruits.at(-1));

// Методы для работы с масивами

// Очередь - добавляем в конец, считываем (удаляем) с начала массива
// Добавление элемента в конец массива
fruits.push("Груша", "Оливки");
console.log(fruits)
// Удаление элемента в начале массива - shift()
console.log("Удаляем первый элемент: " + fruits.shift());
console.log(fruits);

// Стек - добавляем в конец, считываем (удаляем) с конца массива
// Добавление элемента в конец массива - push()
fruits.push("Виноград");
console.log(fruits);
// Удаление элемента в конце массива - pop()
console.log("Удаляем последний элемент " + fruits.pop);

// Добавление элемента в начало массива - unshift()
fruits.unshift("Виноград", "Папайя");
console.log(fruits);

// Доступ к элементам осуществляется - obj[key]
fruits[5] = "Арбуз";
console.log(fruits);

// Тип данных у элементов массива - любой
fruits.push(100);
fruits.push(true);
console.log(fruits);

// Длина массива - динамическая
fruits[99999] = "Опунция";
console.log(fruits);

// Удаление, когда много пустных элементов в середине массива
console.log(fruits.pop());
console.log(fruits.pop());
console.log(fruits.pop());
console.log(fruits);

// Проивзольное свойство у массива
fruits.age = 18;
console.log(fruits);
// Количество length не учитывает свойства
fruits.name = "Кирилл";
console.log(fruits);
console.log(fruits.length);

console.log("for .. of");
for(let fruit of fruits){
    console.log( fruit );
}
console.log(fruits.age);

console.log("for .. in");
for (let key of fruits){
    console.log( fruits[key] );
}

// Многомерные массивы
let summa = 0;
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];
for(let i of matrix) {
    for (let j of i) {
        summa += j;
    }
}
console.log(summa);

console.log(matrix[1][1]); // 1 - строка (от нуля)


let styles = ["Джаз", "Блюз"];
styles.push("Рок-н-ролл");

styles [ Math.floor((styles.length - 1) / 2)] = "Классика";
console.log(styles);


//

delete matrix[1];
delete matrix[2][2];
console.log(matrix);

console.log(fruits)
// Удаляет элементы с 1 позиции, 5 штук
fruits.splice(1,  5)
console.log(fruits);

// splice("Начальная позиция", "Количество удаляемых элементов", "Элемент для добавления 1, ..., "Элемент для добавления n"")
// Добавляет элементы
fruits.splice(1, 0, "Вишня", "Слива");
console.log(fruits);
let b = [];
// concat - создаёт новый массив из ...
console.log(b.concat(fruits, matrix));

fruits.forEach( (item, index, array) => {
    console.log( item + index + array );
});

fruits = ["Слива", "Яблоко", "Слива"]
// Поиск
console.log(fruits.indexOf("Слива"));
console.log( fruits.lastIndexOf("Слива"));


// Поиск в массиве объектов
let users = [
    {id: 1, name: "Станислав"},
    {id: 2, name: "Егор"},
    {id: 3, name: "Никита"},
    {id: 4, name: "Кирилл"},
    {id: 5, name: "Максим"},
    {id: 6, name: "Сергей"},
    {id: 7, name: "Иван"},
]

let result = fruits.find( ( item ) => item.name == "Станислав" );
console.log( result );

result = users.filter( item => item.name == "Станислав" && item.id > 5)
console.log( result );

fruits.sort();
console.log(fruits);

let book = [
    {id: 1, name: "Идиот", author: "Достоевский", price: 1000},
    {id: 2, name: "Сказка о царе салтане", author: "Пушкин", price: 700},
    {id: 3, name: "Капитанская дочка", author: "Пушкин", price: 600},
    {id: 4, name: "Преступление и наказание", author: "Тургенев", price: 1600},
    {id: 5, name: "Отцы и дети", author: "Тургенев", price: 1500},
]

book[2].price = 1600;

// Фильтрация

// Вывести книги дороже 800 рублей
console.log(book.filter(i => i.price > 800));

// Вывести книги Пушкина дороже 650 рублей
console.log(book.filter( i => i.author == "Пушкин" && i.price > 650));

// split() - разбивает строку на массив элементов
let names = "Стас, Егор, Никита, Иван, Сергей, Максим, Кирилл"
let n = names.split(', ');
console.log( n );

let text = "Привет";
let t = text.split("");
console.log( t );

// join() - склейка
let ar = ["Синий", "вечер", "в", "дом", "приходит"];
let ar2 = ar.join(' ');
console.log( ar2 );

let q1 = [4,8,7,9,0,1,4];
console.log( "Массив: " + q1 );
//console.log( "Массив отсортированный: " + q1.sort().reverse() );

console.log( "Массив отсортированный: " + q1.sort());
console.log( "Массив: " + q1.reverse() );

console.log( q1.join("|").split('|') );


