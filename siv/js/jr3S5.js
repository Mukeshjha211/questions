/*

How to iterate inside and object and print all the values inside it without the keys? Give a code example?

Answer:
To iterate over an object and print only its values, you can use:

Object.values() with forEach():

javascript
Copy
Edit
const obj = { name: 'Alice', age: 25, city: 'London' };
Object.values(obj).forEach(value => console.log(value));
// Output:
// Alice
// 25
// London
Using for...in loop:

javascript
Copy
Edit
for (const key in obj) {
  console.log(obj[key]);
}
// Output:
// Alice
// 25
// London


What is NaN property in JavaScript?

Answer:
NaN stands for "Not a Number."
It is a special value in JavaScript returned when a mathematical operation fails.
Examples:

javascript
Copy
Edit
console.log(0 / 0); // Output: NaN
console.log(parseInt('Hello')); // Output: NaN

// Check if a value is NaN:
console.log(isNaN('Hello')); // Output: true
console.log(Number.isNaN(NaN)); // Output: true (better method)


Explain pass by value and pass by reference? Give code example of how you would pass by reference in javascript?


Answer:
Pass by Value:

For primitive types (number, string, boolean, etc.), the value is copied. Changing one doesn’t affect the other.
javascript
Copy
Edit
let a = 10;
let b = a;
b = 20;
console.log(a); // Output: 10 (unchanged)
Pass by Reference:

For objects, the reference (not the actual object) is passed. Changing the object via one reference affects all references.
javascript
Copy
Edit
let obj1 = { name: 'Alice' };
let obj2 = obj1;
obj2.name = 'Bob';
console.log(obj1.name); // Output: Bob


Explain “this” keyword?

Answer:
this refers to the current execution context.
Its behavior depends on how the function is called.
Examples:

Global Context:

javascript
Copy
Edit
console.log(this); // In a browser: Window object
Object Method:

javascript
Copy
Edit
const obj = {
  name: 'Alice',
  greet() {
    console.log(this.name); // Output: Alice
  },
};
obj.greet();
Arrow Function (inherits this from outer scope):

javascript
Copy
Edit
const obj = {
  name: 'Alice',
  greet: () => console.log(this.name),
};
obj.greet(); // Output: undefined


What is memoization in javascript? Can you give a code example implementing the same?

Answer:
Memoization is an optimization technique to store the results of expensive function calls and reuse them.

Example:

javascript
Copy
Edit
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache[key]) {
      cache[key] = fn(...args);
    }
    return cache[key];
  };
}

const add = (a, b) => a + b;
const memoizedAdd = memoize(add);

console.log(memoizedAdd(1, 2)); // Output: 3 (calculated)
console.log(memoizedAdd(1, 2)); // Output: 3 (cached)


What is the data type of variables in JavaScript?

Answer:
JavaScript has dynamic typing, meaning the type of a variable is determined at runtime.
Data Types:

Primitive Types:

string, number, bigint, boolean, null, undefined, symbol.
Non-Primitive Types:

object, function.


What are escape characters? Why are they used? Give code example.

Answer:
Escape characters are special characters preceded by a backslash (\) to perform special functions like line breaks or including quotes.

Examples:

javascript
Copy
Edit
console.log('He said, "Hello!"'); // Double quotes inside a string
console.log('Line1\nLine2'); // Line break
console.log('I\'m learning JavaScript'); // Escape single quote


What is break and continue statements? How are they different?

Answer:
break: Exits the loop immediately.
continue: Skips the current iteration and moves to the next.
Examples:

javascript
Copy
Edit
for (let i = 0; i < 5; i++) {
  if (i === 2) break; // Exits loop when i is 2
  console.log(i);
}
// Output: 0, 1

for (let i = 0; i < 5; i++) {
  if (i === 2) continue; // Skips iteration when i is 2
  console.log(i);
}
// Output: 0, 1, 3, 4


What is the typeof an array in javascript?

Answer:
The typeof operator returns "object" for arrays.

Example:

javascript
Copy
Edit
const arr = [1, 2, 3];
console.log(typeof arr); // Output: "object"

// Check if it's an array:
console.log(Array.isArray(arr)); // Output: true


What are anonymous functions in js? Give an example?


Answer:
Anonymous functions are functions without a name.

Examples:

Assigned to Variables:

javascript
Copy
Edit
const add = function (a, b) {
  return a + b;
};
console.log(add(2, 3)); // Output: 5
Used as Callbacks:

javascript
Copy
Edit
setTimeout(function () {
  console.log('Hello!');
}, 1000);



What's the difference between event.preventDefault() and event.stopPropagation() methods in JavaScript?

Answer:
event.preventDefault():

Prevents the default browser behavior for an event.
Example: Stops form submission.
javascript
Copy
Edit
document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Form submission stopped!');
});
event.stopPropagation():

Stops the event from propagating to parent elements.
javascript
Copy
Edit
document.querySelector('.child').addEventListener('click', (e) => {
  e.stopPropagation();
  console.log('Child clicked!');
});
document.querySelector('.parent').addEventListener('click', () => {
  console.log('Parent clicked!');
});
Output: Only "Child clicked!"


What are higher order function ? Explain with code example. Watch this video to understand better

Answer:
Higher-order functions are functions that either take other functions as arguments or return functions as results.

Examples:

Taking Functions as Arguments:

javascript
Copy
Edit
function calculate(operation, a, b) {
  return operation(a, b);
}
const add = (x, y) => x + y;
console.log(calculate(add, 5, 3)); // Output: 8
Returning Functions:

javascript
Copy
Edit
function greet(name) {
  return function (message) {
    console.log(`${message}, ${name}!`);
  };
}
const greetAlice = greet('Alice');
greetAlice('Hello'); // Output: Hello, Alice!


*/
