let s = "abcabcbb";

// Explain the belowe code in detail
// This function finds the length of the longest substring without repeating characters in a given string `s`.
// It uses a sliding window approach with a set to track characters in the current substring.

let lengthOfLongestSubstring = function (s) {
  let charSet = new Set();
  let left = 0;
  let maxLength = 0;
  for (let right = 0; right < s.length; right++) {
    while (charSet.has(s[right])) {
      charSet.delete(s[left]);
      left++;
    }
    charSet.add(s[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
};
console.log(lengthOfLongestSubstring(s));

// ✅ 2. System Design Prompt (Mini)
// Design a URL Shortener (like bit.ly)

// You need to explain:

// How would you shorten long URLs?
// - Use a hash function to generate a unique identifier for each URL.
// - Store the mapping of the short URL to the long URL in a database.
// - Use a base conversion to create a short string from the unique identifier.
// - Example: Convert the unique identifier to a base62 string (using characters 0-9, a-z, A-Z).
// - Store the short URL in a key-value store (like Redis) for fast access.
// - Ensure the short URL is unique by checking against existing entries in the database.

// How will you handle collisions?
// - Use a hash function that generates a unique identifier based on the long URL.
// - If a collision occurs (i.e., the generated short URL already exists), increment a counter or append a random string to the long URL before hashing again.
// - Alternatively, use a database auto-increment feature to ensure uniqueness.
// - Implement a retry mechanism to generate a new short URL if a collision is detected.

// How to redirect users?
// - When a user accesses the short URL, extract the unique identifier from the URL.
// - Look up the unique identifier in the database to find the corresponding long URL.
// - Redirect the user to the long URL using a 301 redirect (permanent redirect) or a 302 redirect (temporary redirect).
// - Ensure the redirect is fast and efficient to minimize latency.

// Tech stack you'd use for backend & DB
// - Backend: Node.js or Python with a web framework (like Express or Flask).
// - Database: NoSQL database (like MongoDB or DynamoDB) for storing URL mappings.
// - Key-Value Store: Redis for fast access to short URLs.
// - Hashing Library: Use a library for generating hash values (like crypto in Node.js).

// How to scale it to millions of requests?
// - Use load balancers to distribute incoming requests across multiple server instances.
// - Implement caching strategies to reduce database load (e.g., cache frequently accessed URLs in Redis).
// - Use a CDN (Content Delivery Network) to serve static assets and reduce latency.
// - Optimize database queries and use indexing to speed up lookups.
// - Implement horizontal scaling by adding more server instances as traffic increases.
// - Monitor performance and scale resources dynamically based on traffic patterns.

// Answer in text format, use bullet points if you want. Simple & clear.

// ✅ 3. Full-Stack Scenario (React + Node.js)
// React Question:
// You have a React form with 10+ fields, and performance is degrading on every keystroke.

// How would you optimize it?
// Give 3–4 ways (code snippets or concept is fine)

// - **Debouncing Input**: Implement a debounce function to limit the number of state updates on each keystroke. This reduces the frequency of re-renders.
const debounce = (func, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
};
const handleChange = debounce((event) => {
  setInputValue(event.target.value);
}, 300);

// - **Use React.memo**: Wrap components in `React.memo` to prevent unnecessary re-renders when props haven't changed.
import React from "react";
const MyComponent = React.memo(({ value }) => {
  return <div>{value}</div>;
});
// - **Split Form into Smaller Components**: Break the form into smaller components to isolate state and reduce the number of re-renders. Each component can manage its own state.
const FormField = ({ label, value, onChange }) => {
  return (
    <div>
      <label>{label}</label>
      <input type="text" value={value} onChange={onChange} />
    </div>
  );
};
// - **Use Controlled Components Sparingly**: For fields that don't require immediate validation or processing, consider using uncontrolled components with refs to avoid state updates on every keystroke.
const MyInput = React.forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});
// - **Batch State Updates**: If multiple fields are updated at once, batch the state updates to minimize re-renders.
const handleBatchUpdate = (updates) => {
  setState((prevState) => ({
    ...prevState,
    ...updates,
  }));
};

// Day 2 -

/* 

✅ 1. DSA Problem – Medium (Strings + HashMap)
🧠 Problem: Longest Repeating Character Replacement
You are given a string s and an integer k.
You can replace at most k characters in the string to make all the characters in any substring the same.
Return the length of the longest substring with the same letter after at most k replacements.

Example:
txt
Copy
Edit
Input: s = "AABABBA", k = 1  
Output: 4  
Explanation: Replace the one 'A' in the middle with 'B' to get "AABBBBA".
Constraints: Only uppercase letters.

Expected Approach: Sliding window + hashmap.

Answer : 
function characterReplacement(s, k) {
    let left = 0, maxCount = 0, maxLength = 0;
    const count = {};

    for (let right = 0; right < s.length; right++) {
        count[s[right]] = (count[s[right]] || 0) + 1;
        maxCount = Math.max(maxCount, count[s[right]]);

        // If more than k chars need to be replaced, shrink window
        while ((right - left + 1) - maxCount > k) {
            count[s[left]]--;
            left++;
        }

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

// Example usage:
console.log(characterReplacement("AABABBA", 1)); // Output: 4

✅ 2. Mini System Design – Rate Limiter Middleware (Node.js)
❓ Prompt:
You're building a public API. You need to rate limit requests so a user/IP can hit the API only, say, 100 times per 15 minutes.

Design the logic and flow for how this middleware works.

You need to explain:

Where and how you'll store the rate-limiting data (in-memory? Redis?)

How will the middleware work per request?

How do you handle multiple server instances (scalability)?

Bonus:explain the approach

Answer : ✅ Problem Summary:
Limit each user/IP to 100 requests per 15 minutes.

✅ Design Goals:
Fair Usage: Prevent abuse.

Scalable: Should work across multiple servers.

Efficient: Low-latency checks.

Extensible: Easily adjust limits/window.

✅ Core Decisions:
1. Where and how to store rate-limiting data?
Option	Pros	Cons
In-Memory (e.g. JS Map)	Fast, easy to implement	Not shared across servers, not persistent
Redis (Recommended)	Centralized, supports TTL, shared across servers	Needs network I/O, Redis setup

✅ Use Redis (Best for scalability and TTL-based expiration).

2. How the middleware works per request:
Extract user IP (or API key if applicable).

Form a Redis key, e.g. rate_limit:<ip>.

Use Redis commands to:

Check current request count.

If under the limit: increment the count and proceed.

If over the limit: reject with 429 Too Many Requests.

3. Handling Multiple Server Instances
Redis acts as a central data store, shared by all app servers.

This avoids duplicate/inconsistent counters and supports horizontal scaling.

Use Redis TTL to auto-reset counts every 15 minutes.

🧠 Rate Limiting Algorithm
Approach: Fixed Window Counter
Each IP gets a counter reset every 15 minutes.

Efficient and simple.

For even more accurate rate limits (at cost of complexity), consider:

Sliding Window or

Token Bucket Algorithm

🧪 Bonus: Code Outline (Node.js + Express + Redis)
ts
Copy
Edit
// rateLimiter.js
const redis = require('redis');
const client = redis.createClient();
const WINDOW_SIZE_IN_MINUTES = 15;
const MAX_WINDOW_REQUEST_COUNT = 100;

const rateLimiter = async (req, res, next) => {
  const ip = req.ip; // Or req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const key = `rate_limit:${ip}`;

  try {
    const currentCount = await client.get(key);

    if (currentCount === null) {
      // First request, set counter with expiry
      await client.set(key, 1, 'EX', WINDOW_SIZE_IN_MINUTES * 60);
      return next();
    }

    if (parseInt(currentCount) >= MAX_WINDOW_REQUEST_COUNT) {
      return res.status(429).json({
        error: 'Too many requests. Please try again later.',
      });
    }

    // Increment request count
    await client.incr(key);
    next();
  } catch (err) {
    console.error('Redis error in rate limiter:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = rateLimiter;
Usage in Express App
ts
Copy
Edit
const express = require('express');
const rateLimiter = require('./rateLimiter');

const app = express();

// Apply globally
app.use(rateLimiter);

app.get('/api', (req, res) => {
  res.send('Public API Response');
});

app.listen(3000, () => console.log('API running on port 3000'));


✅ 3. React/Node Scenario
❓ Question: How do you secure APIs in a full-stack app?
Give at least 4 strategies or techniques you’d use when building secure APIs in a MERN stack app.
(Include both backend and frontend considerations if possible.)


✅ 1. Authentication & Authorization (Backend & Frontend)
🔒 What:
Verify user identity (Authentication)

Control what users can access (Authorization)

🛠 Techniques:
JWT (JSON Web Tokens) for stateless authentication

Use HTTP-only cookies to store JWT securely

Restrict access with role-based permissions

🔐 Frontend:
Store tokens in HTTP-only cookies (avoid localStorage)

Use Protected Routes (React Router) to guard pages

✅ 2. Input Validation & Sanitization (Backend)
🔒 What:
Prevent malicious data input (e.g. XSS, SQL/NoSQL injection)

🛠 Techniques:
Use libraries like Joi, express-validator to validate input

Sanitize inputs to strip scripts, invalid HTML, etc.

Avoid directly injecting input into DB queries

js
Copy
Edit
// Example with express-validator
app.post('/register', [
  check('email').isEmail(),
  check('password').isLength({ min: 6 })
], handler)
✅ 3. CORS Configuration (Backend)
🔒 What:
Prevent unwanted domains from accessing your API

🛠 Techniques:
Use cors middleware in Express with allowed origins

js
Copy
Edit
app.use(cors({
  origin: 'https://your-frontend.com',
  credentials: true // if using cookies
}));
⚠️ Frontend:
Set credentials: 'include' in fetch/Axios if using cookies

✅ 4. Rate Limiting & Throttling (Backend)
🔒 What:
Prevent abuse, brute force attacks, DoS

🛠 Techniques:
Use middleware like express-rate-limit

Store limit counters in Redis for distributed rate limiting

js
Copy
Edit
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
});

app.use(limiter);
✅ Bonus Strategies:
🔹 5. HTTPS Everywhere
Use SSL/TLS to encrypt data in transit

Use HTTPS in both frontend (React app) and backend

🔹 6. Avoid Sensitive Data Exposure
Don't expose secrets, tokens, or env vars to the frontend

Use .env securely, and serve only what's necessary to the client

🔹 7. Use Helmet for HTTP Security Headers
js
Copy
Edit
const helmet = require('helmet');
app.use(helmet());

*/
