// Инициализация объекта person литеральной нотацией
let person = {
    firstName: "Billy",
    lastName: "Herrington",
    middleName: "Fantoxiv",
    age: 36,
    isStudent: false,
    "have brain": false,
    address: {
        street: "Иркутский тракт",
        apartment: 128,
    }
};

console.log(person.lastName + " " + person.firstName + " " + person.middleName);
person.isStudent = true;
console.log( (person.isStudent) ? "Является студентом" : "Не является студентом" );

// Удаление свойств
delete person.middleName;
console.log(person.lastName + " " + person.firstName + " " + person.middleName);

// Обращение к свойствам записанных в кавычках (состоящих из нескольких слов)
console.log(person["have brain"]);

// let answer = prompt("Введите имя свойства объекта person, которое вам необходимо вывести", "firstName");
// alert( person[answer] );

// Проверка существования свойства в объекте
// Когда свойство существует, но содержит значение undefined - используем только оператор in
console.log( (person.isStudent === undefined) ? "Свойства isStupid существует" : "Свойства isStupid не существует");
console.log( ("isStupid" in person) ? "Свойства isStupid существует" : "Свойства isStupid не существует");

// Перебор свойств и значений объекта
for (key in person) {
    // key - имя свойства
    // person[key] - значение свойства объекта
    console.log(key + " - " + person[key]);
}

console.log(person.apartment.street);

// Копирование объектов и ссылки
// let user = person - user это ссылка на память объекта person
let user = person;
user.lastName = "Идиотов";

console.log("------ Вывод объекта user ------")
for (let key in user) {
    console.log(key + " - " + user[key]);
}
console.log("------ Вывод объекта person ------")
for (let key in person) {
    console.log(key + " - " + person[key]);
}

// Сравненеи по ссылке
// Два объекта равны если это один и тот же объект
console.log( (user === person) ? "Обьекты равны" : "Объекты не равны")
console.log( (user == person) ? "Обьекты равны" : "Объекты не равны")

// В остальных случаях они всегда не равны, даже если они похожи
let a = {
    name: "Станислав",
}
let b = {
    name: "Станислав",
}
console.log( (a === b) ? "Обьекты равны" : "Объекты не равны")
console.log( (a == b) ? "Обьекты равны" : "Объекты не равны")

// Клонирование объекта
let clonePerson = {};
for (let key in person) {
    clonePerson[key] = person[key];
}