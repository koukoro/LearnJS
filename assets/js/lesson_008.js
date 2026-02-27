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
    },
    doSleep: function () {
        console.log("Пошёл нахуй!");
    },
    info: function () {
        console.log( this.firstName + " " + this.lastName );
        this.doSleep();
        //console.log( person.firstName + " " + person.lastName );
    },
    sayHi: function () {
        let arrow = () => console.log( this.firstName );
        arrow();
    }
};

person.sayHello = function () {
    console.log("Привет!");
}

person.sayHello();
person.doSleep();
person.info()
// У стрелочных функций нет своего собственно this
person.sayHi();

// Функция конструктор - именуется заглавной буквой, вызывается только с помощью new
function User(firstName, lastName, age) {
    // this = {} (неявно)
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.sayHello = function () {
        console.log("Меня зовут: " + this.firstName + " " + this.lastName);
    }
    // return this; (неявно
}
let user = new User("Василий", "Уляхин", 36);
console.log(user);
user.sayHello();

// Без использования new - объект не создатся и будет иметь значение undefined
let admin = User("Василий", "Уляхин", 36);
console.log(admin);

// Ошибка: так как свойства не существует: console.log(user.address.street);
console.log( (admin.street) ? user.address.street : "undefined" );
console.log(admin.street?.street);

// ?.() - вызывает функцию объекта, если она существует
let c = {
    do: function () {
        console.log("Что-то делаю!")
    }
}
с.do();
let d = {};
d.do?.();

// ?.[] - обращается к свойству объекта, если он существует
console.log(c?.["name"])
console.log(d?.["name"])