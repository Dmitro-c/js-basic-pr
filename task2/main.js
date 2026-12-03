function formattedPhone(phone) {
    if (!phone || typeof phone !== 'string') {
        return 'Формат функції неправильний';
    }

    const digits = phone.replace(/\D/g, '');

    let countryCode = '+38';
    let operatorCode = '';
    let part1 = '';
    let part2 = '';
    let part3 = '';

    if (digits.length === 12 && digits.startsWith('380')) {
        operatorCode = digits.slice(3, 6);
        part1 = digits.slice(6, 9);
        part2 = digits.slice(9, 11);
        part3 = digits.slice(11, 13);
    } else if (digits.length === 11 && digits.startsWith('80')) {
        if (phone.trim().startsWith('+80')) {
            countryCode = '+8';
            operatorCode = digits.slice(2, 5);
            part1 = digits.slice(5, 8);
            part2 = digits.slice(8, 10);
            part3 = digits.slice(10, 11);
            return `${countryCode} (${operatorCode}) ${part1}-${part2}-${part3}`;
        }
        operatorCode = digits.slice(2, 5);
        part1 = digits.slice(5, 8);
        part2 = digits.slice(8, 10);
        part3 = digits.slice(10, 11);
    } else if (digits.length === 10 && digits.startsWith('0')) {
        operatorCode = digits.slice(1, 4);
        part1 = digits.slice(4, 7);
        part2 = digits.slice(7, 9);
        part3 = digits.slice(9, 10);
    } else {
        return 'Формат функції неправильний';
    }

    return `${countryCode} (${operatorCode}) ${part1}-${part2}-${part3}`;
}

console.log(formattedPhone('+80664567890'));
console.log(formattedPhone('80971234567'));
console.log(formattedPhone('0671234567'));
console.log(formattedPhone('12345'));

function runInteractiveTask2() {
    const inputPhone = prompt('Введіть номер телефону (наприклад: +80664567890, 80971234567 або 0671234567):', '+380664567890');
    if (inputPhone !== null) {
        const result = formattedPhone(inputPhone);
        alert(`Відформатований номер:\n${result}`);
    }
}

runInteractiveTask2();