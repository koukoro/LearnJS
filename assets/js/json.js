// Формат JSON, метод toJSON
// JSON (JavaScript Object Notation) - это общий формат для представления значений и объектов.

let stupid = {
    surname: "Шкорлуханов",
    name: "Станислав",
    patronymic: "Дмитриевич",
    birthday: "2008-05-29",
    sex: true, // но не факт, Ваня сказал ЛАМИНАТ
    courses: ['SQL', 'JS', 'Python', 'C#'],
    address: {
        city: "Томск",
        street: "Леонова",
        building: 5,
        apartment: 255,
    },
    isAdmin: false, // Какой из него админ, угораете? Он тупой как валенок!
    // Свойства пропускающиеся при преобразовании в JSON формат:
    // 1. Свойства-функции (методы)
    sayMumu: function() {
        console.log("А чё я то, вон Егор есть? Чё он ржёт вечно!")
    },
    // 2. Символические ключи и значения
    [Symbol("id")]: 123, // Это будет пропущено
    // 3. Свойства, содержащие undefined.
    something: undefined // так же будет пропущено
}

// Метод JSON.stringify - преобразует объектов в JSON.
// Полученная строка json называется JSON-форматированным или сериализованным объектом.
// Строки используют двойные кавычки. Никаких одинарных кавычек или обратных кавычек в JSON. Так 'John' становится "John".
// Имена свойств объекта так же заключаются в двойные кавычки. Это обязательно. Так sex:true становится "sex":true.
let json = JSON.stringify(stupid);
console.log("Тип данных: ", typeof json); // Строка (string)
console.log("Данные: ", json); // Вывели объект в формате JSON (как строку)

// Полный синтаксис JSON.stringify: let json = JSON.stringify(value[, replacer, space])
json = JSON.stringify(stupid, null, 2);
console.log("Данные о тупице в виде json (строки)");
console.log(json);
// value - Значение для кодирования.
// replacer - Массив свойств для кодирования или функция соответствия function(key, value).
// space - Дополнительное пространство (отступы), используемое для форматирования.
// При вызове JSON.stringify(obj) вызывается метод toJSON, который мы можем переопределить
let admin = {
    name: "admin",
    age: 18,
    toJSON() {
        return this.age
    }
}
// Вернется не {"name":"admin","age":18}, a - 18
console.log(JSON.stringify(admin, null, 2));





// Метод JSON.parse - преобразует JSON обратно в объект. Полный синтаксис - let value = JSON.parse(str[, reviver]);
// str - JSON (строка) для преобразования в объект.
// reviver - Необязательная функция, которая будет вызываться для каждой пары (ключ, значение) и может преобразовывать значение.

let jSon = `{"name":"admin", "age"`