// problem 01
const reverseFunction = (str) => {
    return str.split('').reverse().join('')
}

console.log(reverseFunction('hello'))


// problem 02

const vowelCount = (str) => {
    const vowels = 'aeiouAEIOU'
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count + 1
        }
    }
    return count
}

console.log(vowelCount('programming'))


// problem 03
function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

console.log(isPalindrome("madam"))
console.log(isPalindrome("hello"))

// problem 04
function findMax(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) max = num;
    }
    return max;
}

console.log(findMax([5, 1, 9, 3]));

// problem 05
function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}

console.log(sumArray([1, 2, 3, 4]));
