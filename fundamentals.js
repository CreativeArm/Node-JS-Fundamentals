//1. varibles
const name = "name";
let age = 30;

console.log(name);
console.log(`His name is ${name}, and he's ${age} years old.`);

// 2. function

function greet() {
  console.log("Good morning");
}

greet();

// 3. Data Types

// 4. Object
const user = {
  name: "Amos",
  age: 40,
  location: `Lagos`,
};

//5. Arrays

const animal = ["cat", "dog", "sheep"];

console.log(user.name);
console.log(animal[0]);

// 6 control Flow
//if else statement

if (myAge > 18) {
  console.log(true);
} else {
  console.log(false);
}

var myAge = 10;

// Loops (for, while)

for (let i = 10; i < 15; i++) {
  console.log(i);
}

// fuctions and Arrow fuction

function add(a, b) {
  return a + b;
}

console.log(add(10, 20));

// Arrow fuction
const multiply = (x, y) => {
  return x, y;
};

console.log(multiply(7, 90));

// single line function

const subtract = (a, b) => a - b;

console.log(subtract(200, 2));

const devide = (a, b) => a / b;
console.log(devide(40, 4));

// Callbacks, Promises ans Async/Await

//Callback Example
setTimeout(() => {
  console.log("Hello after 2 seconds");
}, 2000);

//Promise Example

const promise = new Promise((resolve) => resolve(`Done`));
promise.then((result) => console.log(result));

// Async / Await Example

async function greetMe() {
  const message = await Promise.resolve("Hello Async");
  console.log(message);
}

greetMe();
