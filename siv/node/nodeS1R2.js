/*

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

*/
