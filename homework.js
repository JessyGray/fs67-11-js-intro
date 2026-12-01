let res = sumDigits(12345);
console.log(`sum digits of 12345 = ${res}`); // should print 15
res = luckyNumber2(123871); // 1 + 3 + 7 === 2 + 8 + 1
console.log(res ? 'lucky' : 'not lucky'); // should print lucky
res = luckyNumber2(124871); // 1 + 4 + 7 !== 2 + 8 + 1
console.log(res ? 'lucky' : 'not lucky'); // should print not lucky


function sumDigits(n) {
    // TODO returned sum of digits
    let sum = 0;
    while (n !== 0) {
        sum += n % 10; // sum = sum + num % 10
        n = (n - n % 10) / 10;
    }
    return sum;
}

function luckyNumber(num) {
    // TODO returned true if num is lucky and false otherwise
    // lucky number if sum of odd position is equal to sum of even position digits
    let sum1 = 0;
    let sum2 = 0;
    let pos = 1;
    while (num !== 0) {
        if (pos % 2 === 1) {
            sum1 += num % 10
        } else {
            sum2 += num % 10;
        }
        num = (num - num % 10) / 10;
        pos++;
    }
    return sum1 === sum2;
}

function luckyNumber1(num) {
    let sum1 = 0;
    let sum2 = 0;
    while (num !== 0) {
        sum1 += num % 10;
        num = (num - num % 10) / 10;
        sum2 += num % 10;
        num = (num - num % 10) / 10;
    }
    return sum1 === sum2;
}

function luckyNumber2(num) {
    // TODO explain this solution
    let sum = 0;
    while (num) {
        sum = num % 10 - sum;
        num = (num - num % 10) / 10;
    }
    return !sum;
}