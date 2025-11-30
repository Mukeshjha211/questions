/*

What is the difference between IN and BETWEERN Operator?


IN Operator:
The IN operator is used to specify multiple values in a WHERE clause.
It checks if a value matches any value in a given list or subquery.
Example:

sql
Copy
Edit
SELECT * FROM students 
WHERE grade IN ('A', 'B', 'C');
This will fetch all students with grades 'A', 'B', or 'C'.

BETWEEN Operator:
The BETWEEN operator is used to filter data within a range of values, including the boundaries.
Example:

sql
Copy
Edit
SELECT * FROM students 
WHERE marks BETWEEN 50 AND 80;
This will fetch all students with marks between 50 and 80 (inclusive).






How to write an SQL query to find students' names start with 'A'?


We use the LIKE operator with a wildcard %.

Query:

sql
Copy
Edit
SELECT name 
FROM students 
WHERE name LIKE 'A%';
% matches any sequence of characters.
This query returns names starting with 'A', such as "Alice", "Alan".





Write the SQL query to get the third maximum salary of an employee from a table named employees.You have to use OFFSET as other algos are not optimised. (Assume whatever you want to) - [Commonly asked Interview Question]


Using OFFSET is an optimized way to get the third maximum salary without needing subqueries.

Query:

sql
Copy
Edit
SELECT DISTINCT salary 
FROM employees 
ORDER BY salary DESC 
LIMIT 1 OFFSET 2;
ORDER BY salary DESC: Sorts salaries in descending order.
LIMIT 1: Fetches one record.
OFFSET 2: Skips the top two salaries to get the third highest.



What is the ACID property in a database? Explain each one of them .


ACID ensures reliable processing of database transactions.

Atomicity:

Ensures that a transaction is all or nothing.
If any part of a transaction fails, the entire transaction is rolled back.
Example: In a fund transfer, either both debit and credit occur, or neither occurs.
Consistency:

Ensures the database moves from one valid state to another after a transaction.
Example: Maintaining balance constraints in accounts after a transfer.
Isolation:

Ensures transactions occur independently without interference.
Example: Two simultaneous transfers should not affect each other.
Durability:

Ensures committed transactions remain even in the event of a system crash.
Example: Once funds are transferred, they remain transferred even after a failure.




What is a deadlock in SQL?


A deadlock occurs when two or more transactions block each other by holding locks on resources that the other transactions need.

Example:
Transaction A locks Table 1 and waits for Table 2.
Transaction B locks Table 2 and waits for Table 1. This creates a cycle, and both transactions are stuck indefinitely.
Solution:

Use a timeout or a deadlock detection mechanism to resolve deadlocks.
Avoid long transactions or acquire locks in a consistent order.



Is a blank space or zero the same as a NULL value?


No, they are not the same:
NULL: Represents the absence of a value.
Blank Space (' ') or Zero (0): Represent actual values.
Blank space is a character.
Zero is a numeric value.
Example:

sql
Copy
Edit
SELECT * 
FROM students 
WHERE marks IS NULL; -- Filters rows where marks are NULL




What is the usage of the NVL() function?


NVL() is used to replace NULL values with a specified default value.
Syntax:

sql
Copy
Edit
NVL(expression, default_value)
Example:

sql
Copy
Edit
SELECT NVL(marks, 0) AS marks_with_default 
FROM students;
If marks is NULL, it will replace it with 0




What is SQL Injection?

SQL Injection is a vulnerability that allows attackers to execute malicious SQL statements by manipulating user inputs in a query.

Example of Vulnerable Code:
sql
Copy
Edit
SELECT * 
FROM users 
WHERE username = 'admin' AND password = 'password123';
If an attacker inputs ' OR 1=1; --, the query becomes:

sql
Copy
Edit
SELECT * 
FROM users 
WHERE username = '' OR 1=1; --' AND password = 'password123';
This returns all rows, bypassing authentication.

How to Prevent SQL Injection:
Use Prepared Statements or Parameterized Queries:
sql
Copy
Edit
SELECT * 
FROM users 
WHERE username = ? AND password = ?;
Validate User Inputs:
Ensure inputs are in the expected format.
Escape Special Characters:
Use database-specific escape mechanisms.
Limit Database Permissions:
Avoid giving unnecessary permissions to users.

*/
