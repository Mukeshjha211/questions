/* 

1)When do we use async await ?

Improved Answer:
We use async/await to handle asynchronous operations in a way that is more readable and easier to write compared to chaining .then() and .catch() in promises.

async makes a function return a promise.
await pauses the execution of the function until the promise is resolved or rejected, making the code behave like synchronous code while still being asynchronous.
Example:

javascript
Copy
Edit
async function fetchData() {
  console.log("Fetching data...");
  const data = await new Promise((resolve) =>
    setTimeout(() => resolve("Data received"), 2000)
  );
  console.log(data); // Output after 2 seconds: Data received
}
fetchData();


2)What is the reason behind writing await inside async function only?

Improved Answer:
await can only be used inside an async function because it is syntactically tied to the async keyword. The await keyword tells JavaScript to pause the execution of the async function until the promise is resolved or rejected. Without an async function, there is no context for await to operate.

Example (Correct Usage):

javascript
Copy
Edit
async function example() {
  const result = await Promise.resolve("Hello");
  console.log(result); // Output: Hello
}
example();
Example (Incorrect Usage):

javascript
Copy
Edit
const result = await Promise.resolve("Hello"); // SyntaxError: Unexpected reserved word



3)What will the output of this be?

async fun fun1(){

console.log('a');

console.log('b');

await setTimeout(() => console.log('c'), 1000)

await setTimeout(() => console.log('d'), 0)

console.log('e');

}

fun1()

Explain the reason behind the answer?

Improved Explanation:
Your answer is partially correct, but the explanation is incomplete. Let’s break this down step-by-step.

Code Analysis:

javascript
Copy
Edit
async function fun1() {
  console.log("a"); // Synchronous - printed immediately
  console.log("b"); // Synchronous - printed immediately

  await setTimeout(() => console.log("c"), 1000); // Non-promise - runs later, but await does nothing here
  await setTimeout(() => console.log("d"), 0);    // Non-promise - runs later, but await does nothing here

  console.log("e"); // Synchronous - printed after await lines are skipped
}
fun1();
Execution Flow:

console.log("a") - Prints immediately.
console.log("b") - Prints immediately.
await setTimeout - setTimeout is not a promise, so await is ignored, and it schedules c and d for later execution.
console.log("e") - Runs after all synchronous code is completed.
setTimeout callbacks for c and d are executed based on their timers.
Correct Output:
a, b, e (immediate), then d (after 0 ms), and finally c (after 1000 ms).


4) can you solve three above problem, so that we get proper outputs ? Hint await should works properly.


4. Solve the above problem so that await works properly.
Improved Solution:
To make await work properly, wrap setTimeout in a promise.

Correct Code:

javascript
Copy
Edit
async function fun1() {
  console.log("a");
  console.log("b");

  await new Promise((resolve) =>
    setTimeout(() => {
      console.log("c");
      resolve();
    }, 1000)
  );

  await new Promise((resolve) =>
    setTimeout(() => {
      console.log("d");
      resolve();
    }, 0)
  );

  console.log("e");
}
fun1();
Output:
a, b, c, d, e


5) What are callback? What is Callback hell? Can you give an example of callback hell?

Improved Answer:
Callback:
A callback is a function passed as an argument to another function, which is executed after the completion of the outer function.

Callback Hell:
When multiple nested callbacks are used to handle asynchronous operations, it results in deeply nested and hard-to-read code, often referred to as "callback hell."

Example of Callback Hell:

javascript
Copy
Edit
function task1(callback) {
  setTimeout(() => {
    console.log("Task 1 completed");
    callback();
  }, 1000);
}

function task2(callback) {
  setTimeout(() => {
    console.log("Task 2 completed");
    callback();
  }, 1000);
}

function task3() {
  setTimeout(() => {
    console.log("Task 3 completed");
  }, 1000);
}

// Callback Hell
task1(() => {
  task2(() => {
    task3();
  });
});




6) How are promises more superior than callbacks? How do promises solve the issue of callback hell?

Improved Answer:
Superiority of Promises:

Readability: Promises avoid deeply nested structures, making code easier to read.
Chaining: Promises can chain multiple asynchronous operations using .then(), .catch(), and .finally().
Error Handling: Promises provide a unified way to handle errors using .catch(), whereas callbacks require manual error handling.
How Promises Solve Callback Hell: By chaining .then() methods, asynchronous operations are written in a flat and structured manner, instead of deeply nesting callbacks.

Example Using Promises:

javascript
Copy
Edit
function task1() {
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log("Task 1 completed");
      resolve();
    }, 1000)
  );
}

function task2() {
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log("Task 2 completed");
      resolve();
    }, 1000)
  );
}

function task3() {
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log("Task 3 completed");
      resolve();
    }, 1000)
  );
}

// Promises solve callback hell
task1()
  .then(() => task2())
  .then(() => task3())
  .catch((err) => console.error("Error:", err));

*/
