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
import React from 'react';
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
}
);
// - **Batch State Updates**: If multiple fields are updated at once, batch the state updates to minimize re-renders.
const handleBatchUpdate = (updates) => {
    setState((prevState) => ({
        ...prevState,
        ...updates
    }));
}