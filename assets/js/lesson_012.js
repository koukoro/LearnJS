let tasks = [
    { id: 1, title: "Купить молоко", priority: "high", done: false },
    { id: 2, title: "Позвонить маме", priority: "medium", done: true },
    { id: 3, title: "Сделать домашку", priority: "high", done: false },
    { id: 4, title: "Записаться на йогу", priority: "low", done: false },
    { id: 5, title: "Оплатить счета", priority: "medium", done: false },
];

// уровень 1
tasks.push({ id: 6, title: "Прочитать книгу", priority: "low", done: false })
tasks.unshift({ id: 0, title: "Проснуться", priority: "high", done: true })
tasks.pop();
tasks.shift();
console.log( tasks );
// уровень 2
tasks.splice(2, 1, { id: 3, title: "Начать домашку", priority: "high", done: false }, { id: 3.5, title: "Закончить домашку", priority: "high", done: false });
let urgentTasks = tasks.slice(0, 2);
// уровень 3
let low = tasks.fing(task => task.priority === "low");
let high = tasks.filter(task => task.done === false && task.priority === "high");
let pay = tasks.some(task => task.title === "Оплатить счета");
let mom = tasks.findIndex(task => task.title === "Позвонить маме");
// уровень 4
let title = tasks.map(task => task.title.toUpperCase());
tasks.reverse();
let titles = tasks.map(task => task.title).join(" | ");
