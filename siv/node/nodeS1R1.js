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


what is custom hook?



*/
