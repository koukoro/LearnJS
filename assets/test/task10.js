/*
Десятая программа: «Дом, который построил Кекс»
Пока вы работали над интернет-магазином, Кекс решил построить дом. Он начал писать конфигуратор для расчёта площади и стоимости строительства, но утомился.
И правда, зачем писать код самому, если есть разработчики?

Мяу! Допиши за меня конфигуратор. Я создал объект house и задал ему несколько свойств: rooms (количество комнат), floors (этажи),
material (материал для стен), coefficient (средняя площадь каждой комнаты).

Ещё я завёл мапу materialPrice, в которой записал стоимость каждого возможного материала для строительства.

Добавь в объект два метода: calculateSquare, который будет возвращать площадь дома, и calculatePrice,
который будет возвращать стоимость строительства.

Площадь считай так: умножь количество комнат на коэффициент и число этажей в доме.

Цена строительства — произведение площади и стоимости материала дома.

Жду результата! Может, приглашу тебя на новоселье.
*/

let materialPrice = {
    'wood': 1000,
    'stone': 1500,
    'brick': 2000
};
let house = {
    rooms: 10,
    floors: 5,
    material: 'wood',
    coefficient: 10.5,
    calculateSquare: function () {
        let area = this.rooms * this.coefficient * this.floors;
        return area;
    },
    calculatePrice: function () {
        let area = this.calculateSquare();
        let price = area * materialPrice[this.material];
        return price;
    }
}

// Тесты
house.rooms = 1;
house.floors = 1;
house.material = "stone";
house.coefficient = 1;
console.log("Первый тест. Исходное значение: \n" +
    "{\"rooms\":1,\"floors\":1,\"material\":\"stone\",\"coefficient\":1}\n" +
    "Ожидаю результат площадь: 1, стоимость: 1500.");
console.log(house.calculateSquare() == 1 && house.calculatePrice() == 1500);

house.rooms = 6;
house.floors = 8;
house.material = "brick";
house.coefficient = 10;
console.log("Второй тест. Исходное значение: \n" +
    "{\"rooms\":6,\"floors\":8,\"material\":\"brick\",\"coefficient\":10}\n" +
    "Ожидаю результат площадь: 480, стоимость: 960000.")
console.log(house.calculateSquare() == 480 && house.calculatePrice() == 960000);

house.rooms = 3;
house.floors = 6;
house.material = "wood";
house.coefficient = 5.5;
console.log("Третий тест. Исходное значение: \n" +
    "{\"rooms\":3,\"floors\":6,\"material\":\"wood\",\"coefficient\":5.5}\n" +
    "Ожидаю результат площадь: 99, стоимость: 99000.")
console.log(house.calculateSquare() == 99 && house.calculatePrice() == 99000);
