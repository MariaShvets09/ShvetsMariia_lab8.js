'use strict';

// 1. math — приймає функцію і число
function applyMath(fn, x) {
    return fn(x);
}

// приклад
const double = n => n * 2;
console.log(applyMath(double, 5)); // 10


// 2. callback — викликає callback після дії
function doAction(value, cb) {
    cb(value);
}

// приклад
doAction("Hello", msg => console.log(msg)); // Hello


// 3. closure — функція, що запамʼятовує значення
function makeCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

// приклад
const c = makeCounter();
console.log(c()); // 1
console.log(c()); // 2


// 4. chain — виконує дві функції підряд
function chain(f1, f2) {
    return function (x) {
        return f2(f1(x));
    };
}

// приклад
const add3 = n => n + 3;
const mul2 = n => n * 2;

const ch = chain(add3, mul2);
console.log(ch(5)); // (5+3)*2 = 16


// 5. cache — запамʼятовує результат функції
function cache(fn) {
    const saved = {};
    return function (x) {
        if (saved[x] !== undefined) return saved[x];
        saved[x] = fn(x);
        return saved[x];
    };
}

// приклад
const slow = n => n * n;
const fast = cache(slow);

console.log(fast(4)); // 16
console.log(fast(4)); // 16 (з кешу)


// 6. wrapper — обгортає іншу функцію
function wrapper(fn) {
    return function (x) {
        console.log("start");
        const res = fn(x);
        console.log("end");
        return res;
    };
}

// приклад
const say = x => "Hi, " + x;
const wrapped = wrapper(say);

console.log(wrapped("Anna")); // start → end → Hi, Anna