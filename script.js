console.log("Hello, World!");
let x;
console.log(x);
x = 7;
console.log(x);
x = 'bye';
console.log(x);
const pi = 3.1415926;
console.log(pi);
// pi = 3.14;
let y = x;
console.log(y);
let a = 2.718281828;
console.log("a = " + a);
console.log(`a = ${a}`);
const exp = a;
a = 2.72;
console.log('exp = ' + exp + ' or ' + a);
console.log(`exp = ${exp} or ${a}`);
x = true;
console.log(x);
x = null;
console.log(x);
// x = undefined;
// console.log(x);
x = 7 % 5;
console.log(x);
x = 5 - true;
console.log(x);
x = 5 * '2';
console.log(x);
x = 5 + 'true';
console.log(x);
x = 5 + true;
console.log(x);
x = true == 1;
console.log(x);
x = true === 1;
console.log(x);
x = '5';
switch (x) {
    case 5:
        console.log(`number: ${x}`);
        break;
    case '5':
        console.log(`string: ${x}`);
        break;
    default:
        console.log(`Not a five`);
}
let age = 27;
// let vol;
// if (age >= 18) {
//     vol = 42;
// } else {
//     vol = 1.5;
// }
let vol = age >= 18 ? 42 : 1.5;
console.log(`vol = ${vol}`);
x = -age;
console.log(x);
// x++;
// ++x;
let res = ++x;
console.log(x);
console.log(res);
console.log('=== loop ===');
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
console.log('==========');
console.log(typeof res);
res = false;
console.log(typeof res);
res = '5';
console.log(typeof res);
res = undefined;
console.log(typeof res);
res = null;
console.log(typeof res);