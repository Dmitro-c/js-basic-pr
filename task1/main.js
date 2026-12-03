function getRow(firstRow, secondRow, letter = 'a') {
    let count1 = 0;
    let count2 = 0;

    const targetLetter = letter.toLowerCase();

    for (let i = 0; i < firstRow.length; i++) {
        if (firstRow.charAt(i).toLowerCase() === targetLetter) {
            count1++;
        }
    }

    for (let i = 0; i < secondRow.length; i++) {
        if (secondRow.charAt(i).toLowerCase() === targetLetter) {
            count2++;
        }
    }

    if (count1 > count2) {
        return firstRow;
    } else if (count2 > count1) {
        return secondRow;
    } else {
        return `В обох рядках однакова кількість літер "${letter}" (${count1})`;
    }
}

const firstRow = 'Slow and steady wins the race';
const secondRow = 'You can say that again';
console.log('Результат початкового тесту:');
console.log(getRow(firstRow, secondRow)); 

function runInteractiveTask1() {
    const userFirst = prompt('Введіть перший рядок:', firstRow);
    if (userFirst === null) return;

    const userSecond = prompt('Введіть другий рядок:', secondRow);
    if (userSecond === null) return;

    let userLetter = prompt('Введіть літеру для підрахунку (за замовчуванням "a"):', 'a');
    if (!userLetter) userLetter = 'a';

    const result = getRow(userFirst, userSecond, userLetter[0]);
    alert(`Результат:\nРядок з більшою кількістю літер "${userLetter[0]}":\n\n${result}`);
}

runInteractiveTask1();