function sumDigits(n) {
    let sum = 0;
    for (sum; n > 0; sum = sum + (n % 10), n = (n - n % 10) / 10);
    return sum;
}
let n = 12345;
console.log(`Sum of digits of ${n} = ${sumDigits(n)}`);

function luckuNumber(num) {
    let oddSum = 0;
    let evenSum = 0;
    let pos = 1;
    while (num > 0){
        let dig=num%10;
        if (pos%2==0){
            evenSum+=dig;
        }else{
            oddSum+=dig;
        }
        pos++;
        num=(num-num%10)/10;
    }
    return oddSum===evenSum;
}

let res = luckuNumber(123871);
console.log(res ? 'lucky' : 'not lucky');
