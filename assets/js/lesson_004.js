// Цикл с предусловием
let i = 0;
while (i < 3) {
    console.log(`${i} - операция цикла с предусловием`)
    i++;
}

// Цикл с постусловием
i = 10;
do {
    console.log(`${i} - операция цикла с постусловием`)
    i++;
} while (i < 3);

// Цикл с параметром
for(let j = 0; j < 10; j+=3) {
    console.log(`${j} - операция цикла с параметром`)
}

// Прерывание цикла
for (let k = 0; k < 10; k++) {
    console.log("Ой, нам холодно!")
    if (k === 3) {
        break;
    }
}

// Переход к слудующей итерации: continue
for (let k = 0; k < 10; k++) {
    if (k % 2 === 1) {
        continue;
    }
    console.log("Число " + k + " - четное");
}

let result;
badPractice:for (let k = 0; k < 10; k++) {
    for (let f = 0; f < 10; f++) {
        result = +prompt(`Введи значения элемента массива с координатами ${k}, ${f}`)
        if (result === 0) { break badPractice}
    }
}