/* 

✅ 1. DSA Challenge – Medium-Hard (Array + Map + Logic)
🧠 Problem: Subarray Sum Equals K
Given an integer array nums and an integer k, return the total number of continuous subarrays whose sum equals to k.

Example:

js
Copy
Edit
Input: nums = [1,1,1], k = 2  
Output: 2  
// [1,1], [1,1] (2 different continuous subarrays)
Constraints:

Use O(n) time complexity.

Use a hash map to store prefix sums.

Write the function:

js
Copy
Edit
function subarraySum(nums, k) {
  // your code here
}
✅ 2. Mini System Design – File Upload Service (like Google Drive)
❓ Prompt:
Design a basic file upload service where users can upload, download, and delete files.

🎯 Focus points:

How will you store files? What storage system?

How will you store metadata (file name, user, timestamp, size)?

How will you ensure upload reliability (network failure, large files)?

How will you scale this system (lots of users, large files)?

Add authentication/authorization for file access.

✅ Bonus: Mention tech stack (Node.js, Mongo, AWS S3? etc.)
✅ Bonus: How do you handle duplicate uploads or versioning?

✅ 3. React/Node Scenario – Auth Strategy
❓Question:
You're building a MERN app with user login. What are 3 secure ways to store auth tokens in the frontend?

For each, mention:

Pros

Cons

When you'd use it

Also briefly explain how to protect your Node.js backend APIs against token misuse.

*/

// ========== ANSWERS ==========

// ✅ 1. DSA Challenge Solution
function subarraySum(nums, k) {
  const map = new Map();
  map.set(0, 1); // Base case: empty subarray has sum 0

  let prefixSum = 0;
  let count = 0;

  for (let num of nums) {
    prefixSum += num;

    // If (prefixSum - k) exists in map, we found a subarray with sum k
    if (map.has(prefixSum - k)) {
      count += map.get(prefixSum - k);
    }

    // Update map with current prefix sum
    map.set(prefixSum, (map.get(prefixSum) || 0) + 1);
  }

  return count;
}

// Test the function
console.log("Subarray Sum Test:", subarraySum([1, 1, 1], 2)); // Output: 2

// ✅ 2. File Upload Service Design

/*
📁 File Storage:
- Use AWS S3 or Google Cloud Storage for actual files
- Store file metadata in MongoDB/PostgreSQL
- Use CDN for faster downloads

📊 Metadata Storage:
- Database table: files(id, filename, user_id, size, upload_date, file_path)
- Index on user_id for quick user file queries

🔄 Upload Reliability:
- Chunked uploads (break large files into pieces)
- Resume capability using upload IDs
- Retry mechanism with exponential backoff

📈 Scaling Strategy:
- Horizontal scaling with load balancers
- Database sharding by user_id
- CDN for global file distribution
- Microservices architecture

🔐 Authentication:
- JWT tokens for API access
- File-level permissions (owner, shared, public)
- Rate limiting per user

🛠️ Tech Stack:
- Backend: Node.js + Express
- Database: MongoDB for metadata
- Storage: AWS S3
- CDN: CloudFront
- Queue: Redis for background jobs

🔄 Duplicate Handling:
- File hash checking (MD5/SHA256)
- Version control with timestamps
- Deduplication at storage level
*/

// ✅ 3. Frontend Auth Token Storage

/*
🔐 Method 1: HttpOnly Cookies
Pros: 
- XSS resistant, automatically sent with requests
- Secure flag prevents XSS attacks
Cons: 
- Limited to same domain, vulnerable to CSRF
- Can't access via JavaScript
Use when: High security needed, server-side rendering

🔐 Method 2: localStorage
Pros: 
- Easy to access, persists across sessions
- Works with SPA frameworks
Cons: 
- Vulnerable to XSS attacks
- No automatic expiration
Use when: Simple apps, user convenience priority

🔐 Method 3: Memory Storage (useState/useRef)
Pros: 
- Most secure, cleared on page refresh
- No persistence vulnerabilities
Cons: 
- Lost on page refresh, requires re-login
- Complex state management
Use when: Maximum security, banking/financial apps

🛡️ Backend Protection:
- JWT token validation on every request
- Token expiration (short-lived access tokens)
- Refresh token rotation
- Rate limiting per user/IP
- CORS configuration
- Input validation and sanitization
- HTTPS only in production
*/

// Example JWT validation middleware
function authenticateToken(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access token required" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
}
