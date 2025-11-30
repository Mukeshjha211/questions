// nodeS1R1

/* 

When i ask for example please dont copy the example in the resources available online? Make your own examples, only use the online docs for reference

If you are found copying the examples or the answers you will have to repeat everything again





What are the advantages of Node Js?


Node.js offers several advantages, making it a preferred choice for many developers:

Non-blocking I/O Model:
Node.js uses an event-driven, non-blocking I/O model, making it highly efficient for handling concurrent requests.

Example: Suitable for chat applications or real-time collaboration tools like Google Docs.
Single Programming Language:
You can write both frontend and backend code in JavaScript, promoting uniformity across the stack.

Scalability:
Node.js is excellent for building scalable applications due to its ability to handle asynchronous requests efficiently.

Rich Ecosystem (npm):
Node.js has a massive library of modules and packages through npm (Node Package Manager), reducing development time.

High Performance:
Built on the V8 JavaScript engine, Node.js converts JavaScript into machine code, ensuring faster execution.

Cross-platform Development:
With tools like Electron, Node.js allows you to build cross-platform desktop apps using web technologies.






What is module.exports ?


Definition:
module.exports is a special object in Node.js used to expose variables, objects, or functions from one module so they can be used in other files.

Example:

javascript
Copy
Edit
// utils.js
module.exports.greet = (name) => {
  return `Hello, ${name}!`;
};

// app.js
const utils = require('./utils');
console.log(utils.greet('Alice')); // Output: Hello, Alice!
Here, greet is exported from utils.js and imported in app.js.







what are default exports?


Definition:
Default exports allow you to export a single value or function from a module, and the importing file can name the import anything.

Example:

javascript
Copy
Edit
// math.js
export default function square(num) {
  return num * num;
}

// app.js
import square from './math';
console.log(square(4)); // Output: 16
Here, the function square is exported as a default export and imported without curly braces.



What is cors?


Definition:
CORS (Cross-Origin Resource Sharing) is a security feature in web browsers that restricts how resources on a server can be accessed by another origin (domain, protocol, or port).

Why is it used?
It is used to allow or restrict requests from different origins. For instance, if your frontend is hosted on example.com and your backend is on api.example.com, you need to enable CORS to allow communication between them.

Example: In a Node.js Express server:

javascript
Copy
Edit
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Enables CORS for all origins
app.get('/', (req, res) => {
  res.send('CORS enabled!');
});

app.listen(3000, () => console.log('Server running on port 3000'));




What are REST APIs? How does it work?


Definition:
REST (Representational State Transfer) is an architectural style for designing networked applications. REST APIs allow communication between client and server using standard HTTP methods.

How it works?
REST APIs work by exposing endpoints (URLs) that correspond to specific resources or operations. These endpoints respond to HTTP methods like:

GET: Retrieve data
POST: Create data
PUT/PATCH: Update data
DELETE: Remove data
Example: Suppose you have a resource books:

GET /books: Fetch all books.
POST /books: Add a new book.
PUT /books/:id: Update a specific book by ID.
DELETE /books/:id: Delete a specific book by ID.




What is Event loop? (Watch this video to understnad event loop in detail)



Definition:
The event loop is a mechanism in Node.js that handles asynchronous operations, ensuring non-blocking execution of code. It continuously monitors the call stack and callback queue, executing tasks in a coordinated way.

How it works?
The event loop has different phases:

Timers Phase: Executes callbacks from setTimeout and setInterval.
I/O Callbacks Phase: Executes callbacks for completed I/O operations.
Idle, Prepare Phase: Internal tasks.
Poll Phase: Retrieves new I/O events and executes their callbacks.
Check Phase: Executes callbacks from setImmediate.
Close Callbacks Phase: Executes close events.
Example:

javascript
Copy
Edit
console.log('Start');

setTimeout(() => {
  console.log('Timeout');
}, 0);

setImmediate(() => {
  console.log('Immediate');
});

console.log('End');

// Output: Start, End, Immediate, Timeout
Here, setImmediate executes before setTimeout because the event loop prioritizes the "Check" phase over the "Timers" phase.

nodeS1R2

What is expressJS?


Definition:
ExpressJS is a minimal and flexible Node.js web application framework that provides robust tools for building web and mobile applications.

Why use ExpressJS?

Simplifies server-side code development.
Supports middleware for request handling.
Offers routing for handling HTTP methods and URLs.
Integrates easily with databases and templating engines.
Example:

javascript
Copy
Edit
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Welcome to Express!');
});

app.listen(3000, () => console.log('Server is running on port 3000'));




Node js is single threaded or multithreaded?


Answer:
Node.js is single-threaded in the sense that it uses a single-threaded event loop to handle requests. However, it can handle concurrency by offloading I/O tasks to worker threads in its libuv thread pool.




If node js is single threaded then how does it handle concurrency?


Node.js handles concurrency using an event-driven non-blocking architecture. Here’s how it works:

When a task (e.g., reading a file, querying a database) is initiated, it is sent to the libuv thread pool or the operating system.
While the task executes, Node.js continues processing other tasks in the call stack.
Once the task completes, its callback is pushed into the callback queue, and the event loop processes it when the call stack is free.
Example:
javascript
Copy
Edit
console.log('Start');

setTimeout(() => {
  console.log('Task completed');
}, 2000);

console.log('End');

// Output:
// Start
// End
// Task completed




What are the different Http methods? Explain when to use what?



GET:

Purpose: Retrieve data from a server.
Example: Fetching user information.
Example Query:
http
Copy
Edit
GET /users
POST:

Purpose: Send data to the server to create a new resource.
Example: Creating a new user.
Example Query:
http
Copy
Edit
POST /users
Body: { "name": "Alice", "age": 25 }
PUT:

Purpose: Update an existing resource entirely.
Example: Updating all details of a user.
Example Query:
http
Copy
Edit
PUT /users/1
Body: { "name": "Alice", "age": 26 }
PATCH:

Purpose: Partially update an existing resource.
Example: Updating only the age of a user.
Example Query:
http
Copy
Edit
PATCH /users/1
Body: { "age": 26 }
DELETE:

Purpose: Delete a resource from the server.
Example: Deleting a user.
Example Query:
http
Copy
Edit
DELETE /users/1



In SQL what is primary key and foreign key?


Primary Key:

A unique identifier for a record in a table.
No two rows can have the same primary key, and it cannot be NULL.
Example:

sql
Copy
Edit
CREATE TABLE Users (
  userId INT PRIMARY KEY,
  name VARCHAR(100)
);
Foreign Key:

A field in one table that uniquely identifies a row in another table.
Used to establish relationships between tables.
Example:

sql
Copy
Edit
CREATE TABLE Orders (
  orderId INT PRIMARY KEY,
  userId INT,
  FOREIGN KEY (userId) REFERENCES Users(userId)
);


What are middlewares and what does next() function do?



Middleware:
Middleware in ExpressJS refers to functions that execute during the lifecycle of a request to the server. They can:

Modify the request or response objects.
End the request-response cycle.
Pass control to the next middleware using the next() function.
next() function:

Used to pass control to the next middleware or route handler.
Example:

javascript
Copy
Edit
const express = require('express');
const app = express();

const logger = (req, res, next) => {
  console.log(`Request made to ${req.url}`);
  next(); // Passes control to the next middleware
};

app.use(logger);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => console.log('Server is running on port 3000'));




Which module is used to read and write operations in a file?


Answer:
The fs (File System) module in Node.js is used for reading and writing files.

Examples:

Reading a File:

javascript
Copy
Edit
const fs = require('fs');

fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
Writing to a File:

javascript
Copy
Edit
const fs = require('fs');

fs.writeFile('example.txt', 'Hello, World!', (err) => {
  if (err) throw err;
  console.log('File written successfully!');
});



nodeS1R3


/*

✅ 1. What are Web Servers? How are they different from your laptop?


Improved Answer:
Web servers are specialized computers designed to handle HTTP requests and serve web content. They are different from laptops because they are optimized for handling large numbers of concurrent connections and are designed to be more reliable and efficient.


✅ 2. SQL Join and Order By - with Example


Improved Answer:
SQL Join is used to combine rows from two or more tables based on a related column between them. Order By is used to sort the result set by one or more columns.
Example:
SELECT * FROM users JOIN orders ON users.id = orders.user_id ORDER BY users.name;


✅ 3. What are Classes in JavaScript?


Improved Answer:
Classes are blueprints for creating objects.
Classes are a way to create objects with shared properties and methods. They are different from objects because they are more flexible and can be used to create more complex objects.
Example:
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}


✅ 4. What are Constructors? What does super() do in JS?


Improved Answer:
Constructors are functions that create new objects. Super() is used to call the constructor of the parent class.
Example:
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}


✅ 5. What are Destructors? When are they called?


Improved Answer:
Destructors are functions that are called when an object is destroyed. They are called when the object is no longer needed.
Example:
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}


✅ 6. Garbage Collection in JS - When is a variable garbage collected?


Improved Answer:
Garbage collection is the process of freeing up memory that is no longer needed. It is called when a variable is no longer needed.
JS uses automatic garbage collection: it frees memory that is no longer accessible.

A variable is garbage collected if:

It’s no longer referenced.

let user = { name: 'John' };
user = null; // Now the memory is freed

Browser/Node does this automatically, so you don’t usually manage memory directly.


✅ 7.How do you do error logging in your application? (Say you use sentry , Watch this video to understand)


Improved Answer:
Error logging is the process of recording errors and exceptions in an application. It is used to track down the cause of errors and to fix them.
To log errors in production, tools like Sentry help catch, track, and monitor issues.
Example:
npm install @sentry/node

📦 Example:
js
Copy
Edit

const Sentry = require('@sentry/node');

Sentry.init({
  dsn: 'https://examplePublicKey@o0.ingest.sentry.io/0',
});

try {
  throw new Error('Something broke!');
} catch (err) {
  Sentry.captureException(err); // Logs to Sentry dashboard
}

What Sentry Gives You:
Stack traces

Error origin (file, line)

Alerts and issue tracking

Web Dashboard


nodeS2R1


/*

✅ 1. What is Abstraction and Encapsulation?

Improved Answer:
Abstraction is the process of hiding the complex details of an object and showing only the necessary features. Encapsulation is the process of hiding the implementation details of an object and showing only the necessary features.

🔹 Abstraction
Hides complexity by showing only necessary details.

Think of a TV remote — you use it without knowing how it works inside.

🔹 Encapsulation
Protects data by hiding implementation details.

Think of a bank account — you can deposit and withdraw without knowing how the account works internally.


✅ 2. What is a JWT Token?

Improved Answer:
JWT Token is a way to securely transmit information between parties.

🔹 JWT Token
A secure way to transmit information between parties.

Think of a JWT token as a secure envelope that contains information about a user.


JWT (JSON Web Token) is a secure way to transmit info between parties (mostly user authentication).

Looks like:

Copy
Edit
eyJhbGciOi...header.payload.signature
It has 3 parts:

Header: token type + algorithm

Payload: user data (e.g., userId)

Signature: secret-encoded proof of authenticity

🛠️ How to Create a JWT Token in Node.js
bash
Copy
Edit
npm install jsonwebtoken
js
Copy
Edit
const jwt = require('jsonwebtoken');

const payload = { id: 'user123', role: 'admin' };
const secret = 'mySecretKey';

const token = jwt.sign(payload, secret, { expiresIn: '1h' });

console.log(token);
✅ This token can now be sent with API requests (e.g., in headers).


✅ 3.  Explain the flow of login and authentication? How does the backend identify the user?

Improved Answer:
Login flow involves sending credentials to the server, which verifies them and returns a token. The backend identifies the user by decoding the token.

User submits login form → /login API

Backend verifies credentials (check DB)

If valid:

Generate JWT token

Send it to the client

Client stores token (LocalStorage or cookie)

On next API request:

Client sends token in Authorization header

Backend verifies token

If valid → gives access

🔄 Example Login Flow (JWT Auth)
js
Copy
Edit
// LOGIN ROUTE
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await db.findUser(username);

  if (!user || user.password !== password) return res.status(401).send('Invalid');

  const token = jwt.sign({ id: user.id }, secretKey, { expiresIn: '1h' });

  res.json({ token }); // client saves this
});

// PROTECTED ROUTE
app.get('/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    const userData = jwt.verify(token, secretKey);
    res.json({ message: 'Access granted', userData });
  } catch (e) {
    res.status(401).send('Unauthorized');
  }
});


✅ 4.how do you expire it after a certain amount of time?  [Common question]

Improved Answer:
You can set an expiration time when creating the token.

In jwt.sign(...), use expiresIn

js
Copy
Edit
jwt.sign({ id: user.id }, secret, { expiresIn: '1h' }); // expires in 1 hour
⏰ Common formats:
'1h' (1 hour)

'7d' (7 days)

60 (seconds)

Backend automatically denies expired tokens.


✅ 5. Difference Between DELETE and TRUNCATE in SQL

Improved Answer:
DELETE is used to delete specific rows from a table. TRUNCATE is used to delete all rows from a table.

🔹 DELETE
Deletes specific rows.
Example: DELETE FROM users WHERE id = 1;

🔹 TRUNCATE
Deletes all rows.
Example: TRUNCATE TABLE users;


✅ 6. What are the different kinds of joins? Explain each one of them?

Improved Answer:
There are 4 types of joins: INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN.

🔹 INNER JOIN
Returns rows that have matching values in both tables.
Example: SELECT * FROM users INNER JOIN orders ON users.id = orders.user_id;

🔹 LEFT JOIN
Returns all rows from the left table and matching rows from the right table.
Example: SELECT * FROM users LEFT JOIN orders ON users.id = orders.user_id;

🔹 RIGHT JOIN
Returns all rows from the right table and matching rows from the left table.
Example: SELECT * FROM users RIGHT JOIN orders ON users.id = orders.user_id;

🔹 FULL OUTER JOIN
Returns all rows from both tables.
Example: SELECT * FROM users FULL OUTER JOIN orders ON users.id = orders.user_id;


nodeS2R3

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



nodeS3R1.js

/*

1) Enhancing Node.js performance through clustering. How can you do this via forking?Can you write the code?


Improved Answer:
Clustering is a technique to enhance Node.js performance by running multiple instances of the same application.

Forking is a way to create a new process by duplicating the current one.

To use clustering via forking, you can use the cluster module:

js
Copy
Edit
const cluster = require('cluster');
const http = require('http');

if (cluster.isMaster) {
  // Fork workers.
  for (let i = 0; i < 4; i++) {
    cluster.fork();
  }
} else {
  // Workers can share any TCP connection
  // In this case it is an HTTP server
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end('hello world\n');
  }).listen(8080);
}


Node.js is single-threaded, so it can’t use multiple CPU cores by default.

With the cluster module and fork(), you can spawn child processes (workers) to fully utilize all cores.

const cluster = require('cluster');
const http = require('http');
const os = require('os');

const numCPUs = os.cpus().length;

if (cluster.isMaster) {
  console.log(`Master process: ${process.pid}`);
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork(); // fork worker
  }

  cluster.on('exit', (worker, code) => {
    console.log(`Worker ${worker.process.pid} died`);
  });
} else {
  // Worker creates a server
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end(`Handled by PID: ${process.pid}`);
  }).listen(3000);

  console.log(`Worker ${process.pid} started`);
}


2) What is the difference between fork() and spawn() methods in Node.js?

Fork creates a child process that is a coppy of the parent process, while spawn creates a new process from scratch.


Both come from the child_process module but serve different use cases.

Feature	fork()	spawn()
Use-case	Run another Node.js script	Run any command-line program
Communication	Built-in IPC (inter-process communication)	Streams (stdin, stdout, stderr) only
Simplicity	Easy for parent-child messaging	Better for running shell commands

Example:
js
Copy
Edit
// fork.js
const { fork, spawn } = require('child_process');

// Fork a Node script
const child = fork('worker.js');

// Spawn a shell command
const ls = spawn('ls', ['-la']);


3) What are some of the flags used in the read/write operations in files?

The fs.readFile, fs.writeFile, and stream methods accept flags for controlling behavior.

Flag	Meaning
'r'	Read-only
'r+'	Read and write
'w'	Write (create or truncate file)
'w+'	Read and write (create or truncate)
'a'	Append
'a+'	Read and append

Example:
js
Copy
Edit
const fs = require('fs');

fs.open('file.txt', 'a+', (err, fd) => {
  // Opens file for reading and appending
});


4) What is a reactor and proactor pattern in Node.js? Watch this video and explain in your own words?


💡 Based on the concept in libuv, Node.js implements a mix of both.

➤ Reactor Pattern:
Main thread waits for events

When an I/O event is ready (e.g., file read), it notifies the main loop

Main thread reacts by calling a callback

✅ Used for: non-blocking I/O

➤ Proactor Pattern:
I/O operations are executed in the background

Once completed, the callback is triggered automatically

✅ Used internally by Node.js for file system and async operations via libuv

📌 In short:

Node uses Reactor for sockets/network I/O, and Proactor for file I/O and some heavy tasks.


5) What is the purpose of NODE_ENV? Why do we even need the different environments like production and staging?

NODE_ENV is an environment variable used to define the current running environment of your Node app.

Common Values:
"development": Enable logs, debugging tools

"production": Disable verbose logging, enable performance settings

"staging": Testing environment similar to production

Why It Matters:
Controls feature flags, logging, database config, caching

Enables using .env files or conditionals:



*/
