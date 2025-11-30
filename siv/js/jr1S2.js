/* 

Question 6 : what is process.nextTick ?

Improved Answer:
process.nextTick is a Node.js function that schedules a callback function to be executed after the current operation completes but before the event loop continues. It is used for tasks that need to execute immediately after the current phase of the event loop.

Example:
console.log("Start");

process.nextTick(() => {
  console.log("This runs before the next event loop iteration");
});

console.log("End");
Output:

Start
End
This runs before the next event loop iteration
Explanation:

process.nextTick is used to defer the execution of a function until the current operation is complete.
It is different from setImmediate and setTimeout, as it executes callbacks before the next iteration of the event loop.



Question 7: how can you check if a variable is an array?

Improved Answer:
The most reliable way to check if a variable is an array is by using:

Array.isArray(variable);
Example:

const arr = [1, 2, 3];
const notArr = "Hello";

console.log(Array.isArray(arr)); // true
console.log(Array.isArray(notArr)); // false
Why use Array.isArray?

It is the standard method introduced in ES5 to check for arrays.
It works consistently across different environments (unlike typeof, which returns "object" for arrays).
Other less reliable methods (not recommended):

instanceof:

console.log(arr instanceof Array); // true
This might fail in certain cases like if the array comes from a different iframe or window.

Checking the constructor:

console.log(arr.constructor === Array); // true
This is also less reliable if the prototype is tampered with.


Question 8 : Do You know Sql ? What is difference between truncate and delete?

Improved Answer:
Yes, I know SQL. SQL stands for Structured Query Language, used to manage and manipulate databases.

Differences between TRUNCATE and DELETE:

Feature	TRUNCATE	DELETE
Purpose	Removes all rows from a table.	Removes specific rows based on a condition.
Speed	Faster because it does not log individual row deletions.	Slower because it logs each row deletion.
Condition Support	Cannot use WHERE clauses.	Can use WHERE to specify rows to delete.
Rollback	Generally cannot be rolled back (DDL command).	Can be rolled back (DML command).
Resets Identity	Resets auto-increment counters.	Does not reset auto-increment counters.
Triggers	Does not fire triggers.	Fires triggers.
Example:

sql
Copy
Edit
-- TRUNCATE example:
TRUNCATE TABLE employees;

-- DELETE example:
DELETE FROM employees WHERE department = 'HR';
Key Points:

Use TRUNCATE for quickly clearing all rows in a table.
Use DELETE for targeted row deletions with conditions.



Question 9: Do you have any idea about indexing the table ?

Improved Answer:
Yes, indexing in a table is a technique used to improve the performance of database queries by allowing faster data retrieval.

What is an index? An index is a database structure that maintains a sorted order of data for one or more columns in a table, making lookups, sorting, and filtering faster.

Types of Indexes:

Primary Index: Automatically created when a primary key is defined.
Unique Index: Ensures all values in a column are unique.
Clustered Index: Sorts and stores the data rows in the table based on the indexed column.
Non-Clustered Index: Creates a separate structure for the index, which points to the actual rows.
Example:

sql
Copy
Edit
-- Creating an index on a column:
CREATE INDEX idx_employee_name ON employees (name);

-- Query performance improves:
SELECT * FROM employees WHERE name = 'John';
Benefits of Indexing:

Speeds up SELECT queries.
Reduces the time complexity for lookups (from O(n) to O(log n)).
Drawbacks of Indexing:

Slows down INSERT, UPDATE, and DELETE operations because the index needs to be updated.
Consumes additional storage.
When to use indexing:

On columns frequently used in WHERE, JOIN, or ORDER BY clauses.
*/
