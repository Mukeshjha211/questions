/* 

1) What were the 10 new features that were introduced in ES6? Explain each one of them in detail? You will be asked questions on each example you give?

Improved Answer:
Here are 10 significant ES6 features, explained with examples:

Arrow Functions:
A shorthand for writing functions. They are more concise and do not have their own this.

Example:

javascript
Copy
Edit
const add = (a, b) => a + b;
console.log(add(2, 3)); // Output: 5
Template Literals:
Allow embedding expressions and multi-line strings using backticks (``).

Example:

javascript
Copy
Edit
const name = "Alice";
console.log(`Hello, ${name}!`); // Output: Hello, Alice!
Let and Const:
Block-scoped variable declarations. let allows reassignment; const does not.

Example:

javascript
Copy
Edit
let x = 5;
x = 10; // Allowed
const y = 15;
// y = 20; // Error: Assignment to constant variable
Default Parameters:
Provide default values for function parameters.

Example:

javascript
Copy
Edit
const greet = (name = "Guest") => `Hello, ${name}!`;
console.log(greet()); // Output: Hello, Guest!
Destructuring Assignment:
Extract values from arrays or objects into distinct variables.

Example:

javascript
Copy
Edit
const [a, b] = [1, 2];
console.log(a, b); // Output: 1 2

const { name, age } = { name: "Alice", age: 25 };
console.log(name, age); // Output: Alice 25
Rest and Spread Operators:
Collect multiple elements into an array (rest) or expand an array into individual elements (spread).

Example:

javascript
Copy
Edit
const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);
console.log(sum(1, 2, 3)); // Output: 6

const arr = [1, 2, 3];
console.log([...arr, 4]); // Output: [1, 2, 3, 4]
Classes:
Syntax for creating objects using classes and constructors.

Example:

javascript
Copy
Edit
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hi, I'm ${this.name}`;
  }
}
const person = new Person("Alice");
console.log(person.greet()); // Output: Hi, I'm Alice
Promises:
A cleaner way to handle asynchronous code.

Example:

javascript
Copy
Edit
const fetchData = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data fetched"), 1000);
  });
fetchData().then(console.log); // Output: Data fetched
Modules:
Allow splitting code into reusable modules.

Example (file.js):

javascript
Copy
Edit
export const greet = (name) => `Hello, ${name}`;
Example (main.js):

javascript
Copy
Edit
import { greet } from "./file.js";
console.log(greet("Alice")); // Output: Hello, Alice
Enhanced Object Literals:
Simplify creating objects when the property name matches the variable name.

Example:

javascript
Copy
Edit
const name = "Alice";
const obj = { name };
console.log(obj); // Output: { name: "Alice" }


2) Call, Apply, Bind. When to use what ? Can you give an example?

Improved Answer:
Call, Apply, and Bind are methods used to control the this context of a function.

Call:
Invokes a function immediately and allows passing arguments one by one.

Example:

javascript
Copy
Edit
function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}
const person = { name: "Alice" };
greet.call(person, "Hello"); // Output: Hello, Alice
Apply:
Similar to call, but arguments are passed as an array.

Example:

javascript
Copy
Edit
greet.apply(person, ["Hi"]); // Output: Hi, Alice
Bind:
Returns a new function with this bound to a specific context. It doesn’t invoke the function immediately.

Example:

javascript
Copy
Edit
const boundGreet = greet.bind(person, "Hey");
boundGreet(); // Output: Hey, Alice


3) What are different ways to store data in browser? Explain each one of them and when should we use what?

Improved Answer:
Cookies:
Small pieces of data stored on the client-side, sent with every HTTP request.

Used for authentication or session tracking.
Limited to 4 KB.
Example:

javascript
Copy
Edit
document.cookie = "name=Alice; expires=Fri, 31 Dec 2023 12:00:00 UTC;";
localStorage:
Stores data persistently with no expiration date.

Example:

javascript
Copy
Edit
localStorage.setItem("name", "Alice");
console.log(localStorage.getItem("name")); // Output: Alice
sessionStorage:
Stores data temporarily for the duration of the session.

Example:

javascript
Copy
Edit
sessionStorage.setItem("token", "abc123");
IndexedDB:
A low-level API for storing large amounts of structured data.


4)What are generator function in javascript ? How are they different from normal function?

Improved Answer:
A generator function is a special type of function that can pause and resume its execution. They are defined using the function* syntax.

Example:

javascript
Copy
Edit
function* generator() {
  yield 1;
  yield 2;
  yield 3;
}
const gen = generator();
console.log(gen.next().value); // Output: 1
console.log(gen.next().value); // Output: 2

5)Difference between arr.foreach, array.map and array.filter? Take example input array and explain the output which you will get

Improved Answer:
forEach:
Iterates through the array but does not return anything.

Example:

javascript
Copy
Edit
[1, 2, 3].forEach((num) => console.log(num)); // Output: 1 2 3
map:
Returns a new array after applying a function to each element.

Example:

javascript
Copy
Edit
const doubled = [1, 2, 3].map((num) => num * 2);
console.log(doubled); // Output: [2, 4, 6]
filter:
Returns a new array with elements that satisfy a condition.

Example:

javascript
Copy
Edit
const evens = [1, 2, 3, 4].filter((num) => num % 2 === 0);
console.log(evens); // Output: [2, 4]

6)What is the use of arr.reduce? Explain with an example.

Improved Answer:
reduce executes a reducer function on each array element, accumulating the result.

Example:

javascript
Copy
Edit
const arr = [1, 2, 3, 4];
const sum = arr.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // Output: 10

*/
