/*

Explain in detail the answers to the following questions with examples

What is the temporal dead zone?

Improved Answer:
The Temporal Dead Zone (TDZ) is a behavior in JavaScript that occurs when you try to access a variable declared using let or const before its declaration is executed.

Explanation:

Variables declared with let or const are hoisted to the top of their scope but remain uninitialized until their declaration line is executed.
Trying to access these variables before their declaration results in a ReferenceError.
Example:

javascript
Copy
Edit
console.log(x); // ReferenceError: Cannot access 'x' before initialization
let x = 10;

console.log(y); // ReferenceError
const y = 20;
In contrast, var variables are also hoisted but initialized to undefined, so they don't throw an error:

javascript
Copy
Edit
console.log(z); // undefined
var z = 30;

Const person=
{

Name:p1,

Age:24

}

Can we change age to 25? 
Can we do person.push(age:25);

Improved Answer:
Changing age to 25:
const declares an object as immutable in reference (i.e., you cannot reassign person to another object). However, the properties of the object can be modified.
Example:

javascript
Copy
Edit
const person = {
  name: "p1",
  age: 24,
};

person.age = 25; // This is allowed.
console.log(person.age); // 25
Using person.push():
You cannot use push() because person is an object, not an array. The push() method works only on arrays.
Example:

javascript
Copy
Edit
person.push({ age: 25 }); // TypeError: person.push is not a function


3. Write a function to generate random number between 10 and 99?

Improved Answer:
Here’s how you can generate a random number between 10 and 99:

javascript
Copy
Edit
function randomNumber() {
  return Math.floor(Math.random() * (99 - 10 + 1)) + 10;
}

console.log(randomNumber()); // Outputs a random number between 10 and 99
Explanation:

Math.random() generates a random decimal between 0 (inclusive) and 1 (exclusive).
Multiply by the range (99 - 10 + 1) to scale it.
Add the minimum value (10) to shift the range.
Use Math.floor() to remove the decimal part.


4. Difference between settimeout, setinterval setimmediate?

Improved Answer:
Method	Description	Execution Timing
setTimeout	Executes a function after a specified delay.	Runs the callback once after the delay.
setInterval	Executes a function repeatedly with a delay.	Runs the callback repeatedly at specified intervals.
setImmediate	Executes a function immediately after I/O events.	Runs the callback after the current event loop.
Examples:

setTimeout:
javascript
Copy
Edit
setTimeout(() => {
  console.log("Executed after 1000ms");
}, 1000);
setInterval:
javascript
Copy
Edit
let count = 0;
const intervalId = setInterval(() => {
  console.log("Executed every 1000ms");
  count++;
  if (count === 3) clearInterval(intervalId); // Stops after 3 executions
}, 1000);
setImmediate: (Works in Node.js)
javascript
Copy
Edit
setImmediate(() => {
  console.log("Executed immediately after I/O");
});
console.log("This will run before setImmediate");

5. Difference between null and undefined

Improved Answer:
Feature	null	undefined
Definition	Intentional absence of value (explicit).	Variable declared but not assigned a value (implicit).
Type	Object	Undefined
Usage	Represents "no value."	Represents "not assigned."
Examples:

null:
javascript
Copy
Edit
let a = null; // Explicitly assigning no value
console.log(a); // null
undefined:
javascript
Copy
Edit
let b; // Declared but not assigned
console.log(b); // undefined

6. Difference between undeclared and undefined

Improved Answer:
Term	Meaning	Example
Undeclared	Variable is not declared in the program.	Accessing x without declaring it: console.log(x); → ReferenceError
Undefined	Variable is declared but not assigned a value.	let y; console.log(y); → undefined
Examples:

Undeclared Variable:
javascript
Copy
Edit
console.log(x); // ReferenceError: x is not defined
Undefined Variable:
javascript
Copy
Edit
let y;
console.log(y); // undefined
*/
