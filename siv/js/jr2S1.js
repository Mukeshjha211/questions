/*

Question 1: What is output of this (refer this if you dont know about setimmediate - https://www.educative.io/edpresso/what-is-setimmediate-in-nodejs)



SetImmidiate (()=>{

Console.log("first")

})

SetTimeout (()=>{

Console.log("second")

})

Console.log("third");

Improved Answer:

The output is correct:

third, first, second

Explanation:

console.log("third") is executed immediately since it is synchronous code.
setImmediate schedules its callback to run after the current phase of the event loop.
setTimeout schedules its callback to run after a delay (default is 0ms), which places it in the timers phase of the event loop. However, setImmediate callbacks are executed in the check phase, which comes after the timers phase when setTimeout delay is 0ms.


Question 2 : Difference between SetImmidiate and Process.nexttick

Improved Answer:
setImmediate: Schedules a callback to execute in the check phase of the event loop, after I/O events are processed.
process.nextTick: Schedules a callback to execute before the event loop continues, right after the current operation completes.
Key Difference:

process.nextTick executes before any setImmediate callbacks.
Use process.nextTick for tasks that must happen immediately after the current function finishes.
Use setImmediate for tasks that should execute in the next phase of the event loop.



Question 3: What is difference between promise and call back

Improved Answer:
Callback: A function passed as an argument to another function, executed after an operation completes.
Issue: Can lead to "callback hell" when nesting multiple asynchronous operations.

javascript
Copy
Edit
fetchData((data) => {
  processData(data, (result) => {
    saveData(result, (success) => {
      console.log("Data saved!");
    });
  });
});
Promise: An object representing a value that will be available in the future.
Promises help avoid deeply nested callbacks and make asynchronous code more readable.

javascript
Copy
Edit
fetchData()
  .then(processData)
  .then(saveData)
  .then(() => console.log("Data saved!"))
  .catch((error) => console.error(error));
Key Differences:

Promises have cleaner syntax and allow chaining (.then, .catch).
Promises represent a single value, while callbacks can be used for multiple results or events.
Promises support built-in error handling with .catch.



Question 4 : What is output ?



 Let a=New Promise((resolve,reject)=>{

reject ({ msg: 'Something went wrong' ))

})

a.then(ressolve=>{console.log{ressolve}}).catch(err=>{console.log(err.msg) })

Improved Answer:
The output is correct:

Something went wrong

Explanation:

The Promise is rejected with an object { msg: "Something went wrong" }.
The .then block is skipped because the promise was rejected.
The .catch block is executed, where err is the object passed during the rejection.
console.log(err.msg) logs "Something went wrong".

Question 5 : what is output ?



await delay(6000)

SetTimeout (()=>{

console.log("first")

},10000)

console.log("second");

The output is correct:

second, first

Explanation:

await delay(6000) halts execution for 6 seconds.
After 6 seconds, console.log("second") runs because it’s synchronous and not part of the setTimeout.
setTimeout schedules the callback to log "first" after 10 seconds, so it executes after "second".


Question 6: What is function definition ?

Improved Answer:
A function definition specifies the name, parameters, and body of a function. It defines what the function does when it is called.

Syntax:

javascript
Copy
Edit
function functionName(parameters) {
  // Function body: logic to execute when the function is called
}
Example:

javascript
Copy
Edit
function greet(name) {
  return `Hello, ${name}!`;
}
Key Parts:

Name: The identifier used to call the function (greet in the example).
Parameters: Input values the function takes (name in the example).
Body: The block of code executed when the function is called.

*/
