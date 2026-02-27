// Создание коллекции ключ/значение
let map = new Map();

// Добавление в коллекцию пары ключ/значение
map.set("isAdmin", true);
map.set("id", 10);
map.set(1, "One");
map.set(true, "Истинна");

// Проверка существования в коллекции пары ключ/значение по ключу
(map.has( "isAdmin" ) ) ? console.log("Ключ isAdmin существует") : console.log("Ключ isAdmin не существует");
(map.has( "surname" ) ) ? console.log("Ключ surname существует") : console.log("Ключ surname не существует");

// Удаление из коллекции пары ключ/значение по ключу
map.delete( "isAdmin" ); // Ниже при выводе ведет undefined

// Получение пары ключ/значение из коллекции
console.log( map.get("isAdmin") ); // Пары ключ/значение нет - выведет undefined
console.log( map.get("id"));
console.log( map.get(1));
console.log( map.get(true));

// Текущее количество элементов в коллекции
console.log( "В коллекции map: " + map.size + " элемента(ов)" );

// Очистка коллекции
map.clear();
console.log( "в коллекции map после очистки: " + map.size + " элемента(ов)" );

// Новая коллекция ключ/значение (Map)
let balbesMap = new Map([
    ["age", 30],
    ["name", "Антон"],
    ["sex", true],
]);

// Перебор коллекции по ключам
console.log("Перебор коллекции  по ключам");
for (let el of balbesMap.keys) {
    console.log( el );
}

// Перебор коллекции по значениям
console.log("Перебор коллекции  по значениям");
for (let el of balbesMap.values) {
    console.log( el );
}

// Перебор коллекции в формате [ключ, значение]
console.log("Перебор коллекции в формате [ключ, значение]");
for (let el of balbesMap.entries()) {
    console.log( el );
}

// Получение коллекции Map из объекта
let obj = {
    "surname": "Смокотин",
    "name": "Данил",
    age: 18,
}

console.log( "Это объект: " + obj );
let objMap = new Map( Object.entries(obj) );
console.log("Это коллекция Map: " + objMap);

// Получение массива из коллекции Map
let mas = Object.fromEntries(objMap);
console.log( mas );

// Объект Set - коллекция "множество" значений (без ключей), каждое значение может появиться только один раз.
let set = new Set();

// Добавление значений (если оно есть, то ничего не делает)
set.add("Иван");
set.add("Максим");
set.add("Сергей");
set.add("Иван");

// Перебор элементов в коллекции Set
console.log("Перебор элементов в коллекции Set:");
for (let el of set) {
    console.log( el );
}

// Количество элементов в Set
console.log( "Количество элементов в Set: " + set.size + " элемента(ов)" );

// Проверка существования значения в коллекции Set
( set.has("Никита") ) ? console.log("Значение 'Никита' присутствует") : console.log("Значение 'Никита' отсутствует");

// Удаление (возвращает true если значение присутствует, false - отсутствует)
( set.delete("Иван") ) ? console.log("Значение 'Иван' удалено") : console.log("Значение 'Иван' отсутствует");
( set.delete("Иван") ) ? console.log("Значение 'Иван' удалено") : console.log("Значение 'Иван' отсутствует");

// Очистка коллекции
set.clear();
console.log( "В коллекции set после очистки: " + set.size + " элемента(ов)");

/* Перебор Map и Set всегда осуществляется в порядке добавления элементов */

/* Задача */
// Создайте функцию unique(arr), которая вернёт массив уникальных, не повторяющихся значений массива arr.

function unique(arr) {
    return Array.from(new Set(arr));
}

let values = ["Hare", "Krishna", "Hare", "Krishna", "Krishna", "Hare", "Hare", ":-0"];