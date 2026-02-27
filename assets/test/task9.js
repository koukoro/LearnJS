/* Техническое задание

Мяу! Мне нужна программа, которая подсчитает полезность и результативность игроков на основе их статистики. Оформи код в виде функции getStatistics с одним параметром — массивом игроков.

Каждый футболист в этом массиве описывается объектом с тремя полями: имя (свойство name), забитые голы (свойство goals) и голевые пасы (свойство passes).

Функция должна возвращать этот же массив, в котором каждому игроку добавлены ещё два поля: коэффициент полезности по Кексу® (свойство coefficient) и результативность (свойство percent).

Коэффициент полезности считается так: умножаем голы игрока на 2 (потому что я считаю, что голы важнее всего) и прибавляем к этому значению все голевые пасы футболиста.

Результативность (процент забитых мячей футболиста от результата всей команды) считаем так: находим сумму голов всех игроков и выясняем, сколько процентов от этого числа забил каждый футболист. Округляй значение с помощью Math.round.

*/

function getStatistics(players) {
    //Ваш код
    return players;
}

console.log(JSON.stringify(getStatistics([{"name":"Васька","goals":5,"passes":5},{"name":"Байт","goals":12,"passes":2},{"name":"Снежок","goals":2,"passes":7}])) == JSON.stringify([{"name":"Васька","goals":5,"passes":5,"coefficient":15,"percent":26},{"name":"Байт","goals":12,"passes":2,"coefficient":26,"percent":63},{"name":"Снежок","goals":2,"passes":7,"coefficient":11,"percent":11}]));
console.log(JSON.stringify(getStatistics([{"name":"Васька","goals":3,"passes":7},{"name":"Байт","goals":5,"passes":2},{"name":"Снежок","goals":15,"passes":2}])) == JSON.stringify([{"name":"Васька","goals":3,"passes":7,"coefficient":13,"percent":13},{"name":"Байт","goals":5,"passes":2,"coefficient":12,"percent":22},{"name":"Снежок","goals":15,"passes":2,"coefficient":32,"percent":65}]));
console.log(JSON.stringify(getStatistics([{"name":"Васька","goals":3,"passes":2},{"name":"Байт","goals":10,"passes":1},{"name":"Снежок","goals":2,"passes":14}])) == JSON.stringify([{"name":"Васька","goals":3,"passes":2,"coefficient":8,"percent":20},{"name":"Байт","goals":10,"passes":1,"coefficient":21,"percent":67},{"name":"Снежок","goals":2,"passes":14,"coefficient":18,"percent":13}]));
