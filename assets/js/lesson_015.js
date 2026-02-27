// Начало выполнения скрипта
let start = new Date();

// Дата и время
let now = new Date();
console.log( now );


// new Date("Число") - возвращает Timestamp - количество секунд (в JS - миллисекунд) прошедших с полуночи 1 января 1970 года
// 32-битный Unix-timestamp имеет ограничения, известное как "Проблема 2038 года"
console.log( new Date(0) ); // 01.01.1970 00:00:00:000
console.log( new Date(24 * 60 * 60 * 1000) ); // 02.01.1970 00:00:00:

// Получение даты из Timestamp (Даты до полуночи 01.01.1970 берутся со знаком минус)
console.log(new Date(5646546324454));
console.log(new Date(-5646546324454));

console.log(new Date().getTime()); // Timestamp в милисекундах
console.log(Math.trunc(new Date().getTime() / 1000) ); // Timestamp в секундах
console.log(Math.floor(new Date().getTime() / 1000) ); // Timestamp в секундах

console.log (new Date("2026-02-14")); // Время 00:00:00 по UTC+0 (при выводе будет учитываться ваш часовой пояс)

// Полный формат - new Date(year, mount, date, hours, minutes, seconds, ms)
// Обязательный только первые два аргумента
// year - состоит из 4-ех чисел
// month - начинается с 0 (январь) по 11 (декабрь)
// date - день месяца, по умолчанию - 1
console.log(new Date(2026, 0)); // 1 января 2026 года
console.log(new Date(2026, 11, 11)); // 11 декабря 2026 года
// 11 декабря 2026 года 17:30:10
console.log(new Date(2026, 11, 11, 17, 30, 10, 500));

// Получение компоненты даты
console.log (now.getFullYear()); // Текущий год
console.log(now.getMonth()); // Индекс месяца (индексы нумеруются от 0, 0 - это январь, 11 - это декабрь
console.log(now.getDate()); // Текущий номер дня недели
// Получить, соответственно, часы, минуты, секунды или миллисекунды.
console.log (now.getUTCHours());
console.log (now.getMinutes());
console.log (now.getSeconds());
console.log (now.getMilliseconds());
// День недели (0, - это воскресенье, начало недели, а 6 - это суббота)
console.log (now.getDay());
console.log (now.getTimezoneOffset()) // Возвращает разницу в минутах между UTC и местным часовым поясом


let date = new Date();
// Установка компоненты даты
date.setFullYear(2026);
date.setMonth(1);
date.setDate(14);
date.setHours(11);
date.setMinutes(35);
date.setSeconds(10);
date.setMilliseconds(0);
console.log(date);

// Автоисправление даты
date = new Date(2026, 1, 35);

// Текущая метка времени
console.log("Текущая метка времени" + Date.now());

// Разбор строки с датой (возврат таймстамп)
// Формат строки YYYY-MM-DDTHH:ss.sssZ, Символ "T" используется в качестве разделителя.
// Необязательная часть 'Z' обозначает часовой пояс в формате +-hh:mm. Если указать просто букву Z, то получим UTC+0.
console.log(Date.parse('20212-01-26T13:51:50.417+07:00'));



// Конец выполнения скрипта
let end = new Date();
console.log(`Скрипт отработал за ${end - start} миллисекунд`);


// Сколько секунд осталось до завтра?
function secondsTomorrow() {
    let now = new Date();
    let tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);
    let diff = tomorrow - now;
    return Math.round(diff / 1000);
}
alert()
// сколько сегодня прошло секунд?
function secondsToday() {
    let d = new Date();
    return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
}