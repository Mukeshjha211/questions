/* 

Explain these answers in details with examples

Difference between let, var and const

Improved Answer:

Key Differences:

Feature	var	let	const
Scope	Function-scoped	Block-scoped	Block-scoped
Hoisting	Hoisted but initialized as undefined	Hoisted but not initialized	Hoisted but not initialized
Reassignable	Yes	Yes	No
Redeclarable	Yes	No	No
Examples:

var:
javascript
Copy
Edit
function testVar() {
  console.log(a); // undefined (hoisted)
  var a = 10;
  console.log(a); // 10
}
testVar();
let:
javascript
Copy
Edit
function testLet() {
  console.log(b); // ReferenceError: Cannot access 'b' before initialization
  let b = 20;
  console.log(b); // 20
}
testLet();
const:
javascript
Copy
Edit
function testConst() {
  const c = 30;
  console.log(c); // 30
  c = 40; // TypeError: Assignment to constant variable
}
testConst();


Hosting, callbacks, ES6 features

Improved Answer:
1. Hoisting:

Hoisting is the process where function and variable declarations are moved to the top of their scope during the compilation phase. However, initialization is not hoisted.
Example:

javascript
Copy
Edit
console.log(x); // undefined (hoisted declaration)
var x = 5;

console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;
2. Callbacks:

A callback is a function passed as an argument to another function, typically used for asynchronous operations.
Example:

javascript
Copy
Edit
function fetchData(callback) {
  setTimeout(() => {
    callback("Data fetched");
  }, 1000);
}

fetchData((message) => {
  console.log(message); // "Data fetched"
});
3. ES6 Features:

Arrow functions:
javascript
Copy
Edit
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5
Template literals:
javascript
Copy
Edit
const name = "John";
console.log(`Hello, ${name}`); // Hello, John
Destructuring:
javascript
Copy
Edit
const person = { name: "Alice", age: 25 };
const { name, age } = person;
console.log(name, age); // Alice 25

Difference between array.map and array.filter

Improved Answer:
Feature	array.map	array.filter
Purpose	Transforms each element in the array.	Filters elements based on a condition.
Return Type	New array with the same length as the original.	New array with fewer or the same number of elements.
Examples:

array.map:
javascript
Copy
Edit
const numbers = [1, 2, 3];
const doubled = numbers.map((num) => num * 2);
console.log(doubled); // [2, 4, 6]
array.filter:
javascript
Copy
Edit
const numbers = [1, 2, 3];
const even = numbers.filter((num) => num % 2 === 0);
console.log(even); // [2]

How to find the length of an object

Improved Answer:
The .length property is for arrays and strings. To find the length of an object, use Object.keys, Object.values, or Object.entries.

Example:

javascript
Copy
Edit
const obj = { a: 1, b: 2, c: 3 };

console.log(Object.keys(obj).length); // 3
console.log(Object.values(obj).length); // 3
console.log(Object.entries(obj).length); // 3

What are promises? 3 states of promises.

Improved Answer:
A Promise represents a value that may be available now, in the future, or never. It is used for handling asynchronous operations.

3 States of a Promise:

Pending: The initial state.
Fulfilled (Resolved): The operation is completed successfully.
Rejected: The operation failed.
Example:

javascript
Copy
Edit
const promise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Promise resolved!");
  } else {
    reject("Promise rejected!");
  }
});

promise
  .then((result) => console.log(result)) // "Promise resolved!"
  .catch((error) => console.log(error));



Why do we use promises over callbacks and why use await and async?

Improved Answer:
1. Why Promises over Callbacks?

Callbacks can lead to callback hell (nested, hard-to-read code).
Promises allow better chaining and error handling using .then and .catch.
Callback Hell Example:

javascript
Copy
Edit
doTask1((result1) => {
  doTask2(result1, (result2) => {
    doTask3(result2, (result3) => {
      console.log(result3);
    });
  });
});
Using Promises:

javascript
Copy
Edit
doTask1()
  .then(doTask2)
  .then(doTask3)
  .then((result3) => console.log(result3))
  .catch((error) => console.error(error));
2. Why async and await?

async and await make promises easier to write and read.
await pauses execution until a promise resolves.
Example:

javascript
Copy
Edit
async function fetchData() {
  try {
    const data = await fetch("https://api.example.com");
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

fetchData();
Why?

Simplifies promise chaining.
Code looks synchronous but executes asynchronously.
*/
