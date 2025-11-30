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