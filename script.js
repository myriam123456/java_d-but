function reverseString(str) {
    return str.split("").reverse().join("");
}

function countCharacters(str) {
    return str.length;
}


function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

function sumArray(arr) {
    return arr.reduce((total, num) => total + num, 0);
}

function filterArray(arr, conditionFunc) {
    return arr.filter(conditionFunc);
}


function factorial(n) {
    if (n < 0) return undefined;
    return n === 0 ? 1 : n * factorial(n - 1);
}

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function fibonacci(n) {
    let result = [];
    let a = 0, b = 1;

    for (let i = 0; i < n; i++) {
        result.push(a);
        [a, b] = [b, a + b];
    }

    return result;
}
