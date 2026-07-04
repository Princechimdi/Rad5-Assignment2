// A1 Assignment
function sayHello(){
    console.log("Hello, World!");
}
sayHello();

// Question 2.
function greetUser(name) {
    return "Welcome, " + name + "!";
}
console.log(greetUser("Prince"));

// qUESTION 3
function addTwoNumbers(a,b){
    return a + b;
}
console.log(addTwoNumbers(2, 5));

// Question 4
function Even(number){
    return number % 2 === 0;
}
//console.log(Even(20));
console.log(Even(15));

// Question 5
const addTwoNumbers = (a, b) => {
    return a + b;
}
console.log(addTwoNumbers(2, 5));

// Question 6
function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}
console.log(getFullName("Prince","Ebereonwu"));

// Question 7
function square(num){
    return num * num;
}
console.log(square(10));

// Question 8
function greet(name = "friend") {
    return "hello, " + name + "!";
}
console.log(greet("Prince"));

//A2 — Intermediate
// Question 9
function calculateArea(length, width) {
    return length * width;
}
console.log(calculateArea(5, 10));

// Question 10
function  maxOfTwo(a, b){
    if(a > b){
        return a;
    }       
}
console.log(maxOfTwo(10, 5));

// Question 11
function maxOfThree(a, b, c) {
    return Math.max(a, b, c);
}
console.log(maxOfThree(10, 5, 15));

// Question 12
function sumArray(arr){
    return arr.reduce((acc, curr) => acc + curr, 0);
}
console.log(sumArray([1, 2, 3, 4, 5])); 

// Question 13
function countVowels(str) {
    return str.match(/[aeiou]/gi)?.length || 0;
}
console.log(countVowels("Hella, Waarld!"));

// Question 14
function reverseString(str){
    return str.split("").reverse().join("");
}
console.log(reverseString("Hello, World!"));

// Question 15
function sumAll(...numbers){
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sumAll(1, 2, 3, 4, 5));

// Question 16
function isPalindrome(str) {
    const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleanedStr === cleanedStr.split("").reverse().join("");
}
console.log(isPalindrome("A man, a plan, a canal, Panama"));

// Question 17
function factorial(n) {
    return n === 0 ? 1 : n * factorial(n - 1);
}
console.log(factorial(5)); 

// Question 18
function  celsiusToFahrenheit(celsius){
    return (celsius * 9/5) + 32;
}
console.log(celsiusToFahrenheit(0));

// A3 — Advanced (Closures, Callbacks, Higher-Order Functions)
// Question 19
function createCounter(){
    return function(){
        let count = 0;
        return function(){
            count++;
            return count;
        };
    };
}
console.log(createCounter()()); 


// Question 20
function  multiplyBy(factor){
    return function(n){
        return n * factor;
    };
}
console.log(multiplyBy(2)(5)); 

// Question 21
function processArray(arr, callback){
    return arr.map(callback);
}
console.log(processArray([1, 2, 3], num => num * 2));

// Question 22
function average(arr) {
    const sum = arr.reduce((acc, curr) => acc + curr, 0);
    return sum / arr.length;
}

console.log(average([10, 20, 30, 40, 50])); 


// Question 23
function findLargest(arr) {
    return arr.reduce((largest, current) => {
        return current > largest ? current : largest;
    });
}

console.log(findLargest([10, 25, 8, 40, 15])); 

// Question 24
function filterOldEnough(people, minAge){
return people.filter(person => person.age >= minAge);
}
console.log(filterOldEnough([{ name: "Alice", age: 25 }, { name: "Bob", age: 17 }, { name: "Charlie", age: 30 }], 18));

// Question 25
(function () {
  let sum = 0;

  for (let i = 1; i <= 100; i++) {
    sum += i;
  }

  console.log(sum);
})();

//Section B: Mathematical Operators
// Question 1
let result = 25 + 30;
console.log(result);

// Question 2
let result = 50 % 7;
console.log(result);

// Question 3
let output = 10 - "4";
console.log(output); 
// the output will be 6

// Question 4
let output = "10" + 4;
console.log(output);
// the output is 104 i still dont know why tho

// Question 5
let output = 3 ** 4;
console.log(output); 

// Question 6
let x = 5;

x += 10;

console.log(x);

//Section C: Conditions
//C1 
//Question 1

function checkAge(age) {
    if (age >= 18) {
        console.log("Adult");
    } else {
        console.log("Minor");
    }
}

checkAge(20);


// //  Question 2.
function isPositive(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

console.log(isPositive(-5));


// //  Question  3.
function canVote(age, isCitizen) {
    return age >= 18 && isCitizen;
}

console.log(canVote(20, true));


// // Question  4.
function checkLogin(username, password) {
    if (username === "admin" && password === "1234") {
        return "Access Granted";
    } else {
        return "Access Denied";
    }
}

console.log(checkLogin("admin", "1234"));


// // Question 5.
let n = 7;
let type = n % 2 === 0 ? "Even" : "Odd";

console.log(type);


