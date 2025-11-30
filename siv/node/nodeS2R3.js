/*

✅ 1. What is a First-Class Function in JavaScript?


Improved Answer:
A first-class function is a function that can be passed as an argument to other functions, returned from other functions, and assigned to variables.
Example:
function add(a, b) {
  return a + b;
}

✅ 2. What is Node.js and how it works?


Improved Answer:
Node.js is a runtime environment for executing JavaScript code outside of a browser.

It uses an event-driven, non-blocking I/O model that makes it lightweight and efficient.


Node.js is a JavaScript runtime built on Chrome’s V8 engine for executing JS on the server-side.

How It Works:
Uses event-driven, non-blocking I/O

Runs single-threaded, but uses background workers for heavy tasks (via libuv)

Best for I/O-heavy apps (APIs, web servers, real-time apps)


✅ 3. Commonly Used Timing Features in Node.js


Improved Answer:
Node.js has several timing features:

setTimeout: Executes a function after a delay
setInterval: Executes a function repeatedly at intervals
clearTimeout: Clears a setTimeout
clearInterval: Clears a setInterval
process.nextTick: Executes a function after the current operation, but before the next event loop tick
setImmediate: Executes a function after the current event loop tick

Node provides built-in timers like:

Function	Purpose
setTimeout()	Delay function execution
setInterval()	Run function repeatedly
setImmediate()	Executes after current event loop
process.nextTick()	Executes before event loop continues

 Difference between process.nextTick() and setImmediate()


Improved Answer:
process.nextTick() and setImmediate() are both used to schedule functions to run after the current operation, but they have different timing.

process.nextTick() runs before the next event loop tick, while setImmediate() runs after the current event loop tick.


✅ 4. What is fork() in Node.js?


Improved Answer:
fork() is a method in Node.js that creates a new child process.

It is used to run a script or program in a new process.


fork() is used to create a child process that runs a separate Node.js script.

Use-case:
Useful for CPU-heavy operations that would block the main thread.

Example:
js
Copy
Edit
const { fork } = require('child_process');
const child = fork('child.js');

child.send('start');
child.on('message', msg => console.log(msg));


✅ 5. How many types of API functions are there in Node.js?


Improved Answer:
There are 3 types of API functions in Node.js:

Synchronous functions (like readFileSync)


Asynchronous functions (like setTimeout)

Event-driven functions (like EventEmitter)



Node.js offers two major types of API functions:

Asynchronous (Non-blocking) – Preferred

Example: fs.readFile()

Synchronous (Blocking)

Example: fs.readFileSync()

🟢 Use async for performance, sync only for small scripts or CLI tools.

difference between sync and async

Improved Answer:
Sync functions block the main thread, making the app unresponsive.
Async functions don’t block the main thread, allowing the app to remain responsive.
Sync is simpler but blocks the main thread.
Async is more complex but doesn’t block the main thread.


✅ 6.What do you understand by callback hell?

Improved Answer:
Callback hell occurs when multiple nested callbacks make the code difficult to read and maintain.
Example:
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(err);
  } else {
    console.log(data);
  }
});


Callback hell is the messy, deeply nested code you get when many async operations are chained using callbacks.

Example:
js
Copy
Edit
doA(() => {
  doB(() => {
    doC(() => {
      // 😵 hard to manage, debug, maintain
    });
  });
});
🛠️ Fixed using Promises or async/await.


✅ 7. If Node.js is Single-Threaded, How Does It Handle Concurrency?


Improved Answer:
Node.js uses an event-driven, non-blocking I/O model to handle concurrency.

It uses a single thread to handle requests, but uses background workers for heavy tasks.



Great question — here’s the key:

Node uses a single main thread for JS code

For I/O operations (file, DB, network), Node delegates work to the OS using libuv + thread pool

Once the task is done, Node puts the result in a callback queue and runs it in the main thread

🧠 So Node is asynchronous, not multi-threaded, for concurrent I/O — that's why it’s fast.


✅ 8. What is node.js streams?

Improved Answer:
Streams are a way to handle large amounts of data efficiently.
Example:
fs.createReadStream('file.txt').pipe(fs.createWriteStream('file2.txt'));


Streams allow handling large data piece by piece instead of loading everything at once.

There are 4 types:

Readable – read data (e.g., fs.createReadStream)

Writable – write data

Duplex – both read & write

Transform – modify data as it's read/written

Example:
js
Copy
Edit
const fs = require('fs');
fs.createReadStream('big.txt').pipe(fs.createWriteStream('copy.txt'));



✅ 9. What are node.js buffers?

Improved Answer:
Buffers are a way to handle binary data efficiently.
Example:
const buf = Buffer.from('Hello, world!');
console.log(buf.toString());


Buffers are raw binary data (like images, files) stored in memory outside the V8 heap.

Used when dealing with:

File systems

Streams

TCP connections

Example:
js
Copy
Edit
const buf = Buffer.from('Hello');
console.log(buf); // <Buffer 48 65 6c 6c 6f>


✅ 10. What Are the 5 Exit Codes of Node.js?

Improved Answer:
The 5 exit codes of Node.js are:
0: Success
1: Generic error
2: Internal error
3: Syntax error
4: Validation error


Exit codes are used to identify why a Node.js process exited.

Code	Meaning
0	Success
1	Uncaught fatal exception
2	Unused (reserved)
3	Internal JavaScript parse error
4	Internal fatal error (e.g., V8)

Run this to test:

js
Copy
Edit
process.exit(1); // force exit with error code













*/
