// Problem 1: Reverse a String

function reverseStr(str) {
  return str.split("").reverse().join("");
}
console.log(reverseStr("hello"));

// Problem 2: Count Vowels in a String

function count(str) {
  let countNum = 0;
  let vowels = "aeiou";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      countNum++;
    }
  }
  return countNum;
}
console.log(count("programming"));

// Problem 3: Check for Palindrome

function palindrome(str) {
  let reverse = str.split("").reverse().join("");
  if (str === reverse) {
    return true;
  }
  return false;
}
console.log(palindrome("madam"));

// Problem 4: Find the Maximum Number

function maximumNumber(num) {
  let max = 0;
  for (let i = 0; i < num.length; i++) {
    if (num[i] >= max) {
      max = num[i];
    }
  }
  return max;
}

console.log(maximumNumber([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array

function duplicates(arr) {
  let newArray = [];
  for (let i = 0; i < arr.length; i++) {
    if (!newArray.includes(arr[i])) {
      newArray.push(arr[i]);
    }
  }
  return newArray;
}

console.log(duplicates([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array

function sumOfNum(num) {
  let total = 0;
  for (let i = 0; i < num.length; i++) {
    total = total + num[i];
  }
  return total;
}

console.log(sumOfNum([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array

function evenNumvers(even) {
  let evenNum = [];
  for (let i = 0; i < even.length; i++) {
    if (even[i] % 2 === 0) {
      evenNum.push(even[i]);
    }
  }
  return evenNum;
}
console.log(evenNumvers([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word

function capitalize(str) {
  return str
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
console.log(capitalize("hello world"));

// Problem 9: Find the Factorial of a Number

function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorial(5));

// Problem 10: PingPong Challenge

function pingPong(num) {
  for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPong(20);
