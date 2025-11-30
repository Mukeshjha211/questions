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








*/