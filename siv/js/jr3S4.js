/* 

Explain the different ways of creating object in javascript? Explain all the 3 ways.

Improved Answer:
Using Object Literals (Simplest and most common way):

javascript
Copy
Edit
const obj = { name: 'Alice', age: 25 };
console.log(obj); // Output: { name: 'Alice', age: 25 }
Using new Object():

javascript
Copy
Edit
const obj = new Object();
obj.name = 'Bob';
obj.age = 30;
console.log(obj); // Output: { name: 'Bob', age: 30 }
Using Constructor Functions:

javascript
Copy
Edit
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const obj = new Person('Charlie', 35);
console.log(obj); // Output: Person { name: 'Charlie', age: 35 }
Using Object.create():

javascript
Copy
Edit
const prototypeObj = { greet: () => 'Hello!' };
const obj = Object.create(prototypeObj);
obj.name = 'David';
console.log(obj.greet()); // Output: Hello!


What are Object Prototype Methods

Improved Answer:
Object Prototypes:
In JavaScript, every object inherits properties and methods from a prototype.

Common Prototype Methods:

Object.prototype.toString()
Returns a string representation of the object.
Example:

javascript
Copy
Edit
const obj = { name: 'Alice' };
console.log(obj.toString()); // Output: [object Object]
Object.prototype.hasOwnProperty()
Checks if the object has a property as its own (not inherited).
Example:

javascript
Copy
Edit
const obj = { name: 'Alice' };
console.log(obj.hasOwnProperty('name')); // Output: true
Object.prototype.valueOf()
Returns the primitive value of the specified object.
Example:

javascript
Copy
Edit
const obj = new Number(10);
console.log(obj.valueOf()); // Output: 10


What is object chaining in javascript? Can you create functions to explain object chaining better?

Improved Answer:
Object Chaining:

Refers to calling multiple methods on an object in a single statement.
Works by returning the object itself (this) after each method call.
Example:

javascript
Copy
Edit
const obj = {
  name: 'Alice',
  setName(newName) {
    this.name = newName;
    return this;
  },
  greet() {
    console.log(`Hello, ${this.name}`);
    return this;
  },
};

obj.setName('Bob').greet().setName('Charlie').greet();
// Output:
// Hello, Bob
// Hello, Charlie



What is the main difference between fat arrow function and normal function?
Can you give an example to explain how "this" works differenetly with fat arrow function and normal function?


Improved Answer:
Syntax:

Arrow functions use a concise => syntax, whereas normal functions use the function keyword.
Behavior of this:

Arrow Functions:
They don’t have their own this. They inherit this from the surrounding lexical context.
Normal Functions:
They have their own this that depends on how they are invoked.
Usage:

Arrow functions are great for callbacks or short functions, while normal functions are more versatile and suitable for defining methods.
Example:

javascript
Copy
Edit
const obj = {
  name: 'Alice',
  arrowFunc: () => {
    console.log(this.name); // Output: undefined (inherited from global context)
  },
  normalFunc() {
    console.log(this.name); // Output: Alice (has its own `this`)
  },
};

obj.arrowFunc();
obj.normalFunc();


What are the advantages of Axios vs other competitors( like fetch, http, got etc)? Why is axios so widely used?

Improved Answer:
Axios:

Automatic JSON parsing of responses.
Supports interceptors for modifying requests/responses.
Built-in timeout support.
Simplifies error handling compared to Fetch.
Fetch:

Native to modern browsers, lightweight.
Requires manual handling of JSON conversion and errors.
Example:

javascript
Copy
Edit
// Axios Example:
axios.get('https://api.example.com').then(res => console.log(res.data));

// Fetch Example:
fetch('https://api.example.com')
  .then(res => res.json())
  .then(data => console.log(data));


What are closures? Explain with an example? (Favourite interview question)

Improved Answer:
Closures:
A closure is a function that "remembers" the variables from its lexical scope even when the function is executed outside that scope.

Example:

javascript
Copy
Edit
function outerFunction(outerVariable) {
  return function innerFunction(innerVariable) {
    console.log(`Outer: ${outerVariable}, Inner: ${innerVariable}`);
  };
}

const newFunc = outerFunction('outside');
newFunc('inside');
// Output: Outer: outside, Inner: inside


What is the output of this console.log(0.1 + 0.2). Why is it not 0.3?[Famous Interview question]- Watch this video to know.


Answer:
Output: 0.30000000000000004

Why?
This happens due to floating-point precision errors in JavaScript.
JavaScript uses binary floating-point (IEEE 754), which cannot represent some decimal numbers exactly.
Solution: Use .toFixed() or Math.round() for better precision.

javascript
Copy
Edit
console.log((0.1 + 0.2).toFixed(2)); // Output: 0.30


What will be the output of this console.log((0.2+ 0.3) === 0.5)

Answer:
Output: false

Why?
The result of 0.2 + 0.3 is slightly more than 0.5 due to the same floating-point precision issue.
Explanation:

javascript
Copy
Edit
console.log(0.2 + 0.3); // Output: 0.5000000000000001
console.log((0.2 + 0.3) === 0.5); // Output: false

*/
