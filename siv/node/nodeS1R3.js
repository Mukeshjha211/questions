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

*/
