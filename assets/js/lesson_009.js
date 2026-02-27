// Тип данных Symbol
let id = Symbol("Идентификатор");
let ID = Symbol("Идентификатор");

console.log(id === ID);

// Символы не преобразуются автоматически в строки!
// alert(id); - Ошибка!, так как id не строка
alert(id.toString());

let number = Symbol("Код")
let user = {
    name: "Billy",
    [number]: 123,
}
user[id] = 1;
user[ID] = 10;
console.log(user[id]);
console.log(user[number]);

// Символы игнорируются циклом for...in
console.log("------");
for (let key in user) {
    console.log(key);
}
console.log("------");
// Преобразование объектов в примитивы
console.log(user)
alert(user)

// Хинты
let user = {
    name: "John",
    money: 1000,

    [Symbol.toPrimitive](hint) {
        alert(`hint: ${hint}`);
        return hint == "string" ? `{name: "${this.name}"}` : this.money;
    }
};

// Демонстрация результатов преобразований:
alert(user); // hint: string -> {name: "john"}
alert(+user); // hint: number -> 1 000
alert(user + 500); // hint: number -> 1 500

// Если в объекте нет метода [Symbol.toPrimitive](hint) {},
// то JS пытается найти методы toString (для хинта "string") и valueOf (для других хинтов)

let admin = {
    name: "Василий",
        age: 38,
    toString: function() {
        return this.name;
    },
    value: function() {
        return this.age;
    },
}
alert(admin);
alert(admin + 10);