// Question 1: What is difference between let and const? What is the difference between let and var?
/* 

Improved Answer:
let:

let is block-scoped, meaning it is accessible only within the block where it is declared.
You can reassign a value to a variable declared with let.
const:

const is also block-scoped, similar to let.
The value assigned to a const variable cannot be reassigned, but if it is an object or array, the contents of the object or array can be mutated.
var:

var is function-scoped (or global-scoped if declared outside a function) and not block-scoped.
var variables can be redeclared and reassigned, which can lead to unexpected behavior.
var variables are hoisted and initialized with undefined, while let and const are hoisted but remain in a "temporal dead zone" until their declaration.
Key Differences:

let and const are block-scoped; var is function-scoped.
const is immutable (cannot be reassigned); let and var can be reassigned.
Avoid using var in modern JavaScript due to its potential for bugs.

*/

// Question 2 : what is output of this function

// function sample (){

// for (let i=0; i<=5;i++){

// setTimeout (() => Console.log(i), 1000 );

// }

// }

/* 
Improved Answer:
The output will be:

0, 1, 2, 3, 4, 5

Explanation:

The let keyword is block-scoped, so each iteration of the loop creates a new binding for i.
The setTimeout function captures this binding, so when it executes after 1000ms, it logs the current value of i.
As a result, the numbers 0 through 5 are logged sequentially.
If var were used instead of let, all setTimeout calls would log 6 because var is function-scoped and the value of i would be the same (the final value after the loop ends).

*/

// Question 3 : what is output of this

// SetTimeout(()=>{

// Console.log("a");

// },2000)

// Console.log("b") ;

/*
Improved Answer:
The output is correct:

b, a

Explanation:

The setTimeout function schedules the console.log("a") to run after 2000ms.
However, console.log("b") is executed immediately because JavaScript is single-threaded and executes synchronous code first.
Thus, "b" is logged before "a".
 */

// Question 4: how can you print a first and b later with. You are not allowed to use any extra setTimeouts?

/* 
Improved Answer:
This is incorrect. The correct approach is to move the console.log("b") into the setTimeout callback so it executes after console.log("a").

Here’s how:

javascript
Copy
Edit
setTimeout(() => {
  console.log("a");
  console.log("b");
}, 2000);
Explanation:

The goal is to control the sequence of logs. By placing both console.log statements within the same setTimeout, you ensure a is logged before b without needing additional timers.

*/

// Write your answer in the editor below.
