/*

What is a view ? (Commonly asked)


A view in SQL is a virtual table based on the result of a SELECT query. It doesn’t store data physically; instead, it dynamically retrieves data from underlying tables.

Example of a View:
sql
Copy
Edit
CREATE VIEW EmployeeView AS
SELECT name, department, salary
FROM employees
WHERE department = 'HR';
Usage: You can now query EmployeeView as if it were a table:
sql
Copy
Edit
SELECT * FROM EmployeeView;


Why do we even need Views?


Views provide several benefits:

Simplify Complex Queries: Abstract complex SQL logic into a single view for easier reuse.
Data Security: Restrict access to certain columns or rows of a table.
Example: Hide sensitive employee data like salaries.
Maintain Consistency: Provide a stable structure for querying even if the underlying schema changes.
Reusability: Avoid writing the same complex query multiple times.
Improve Readability: Make queries cleaner and easier to understand.


What is normalisation of database?


Normalization is the process of organizing a database to reduce redundancy and improve data integrity. It breaks down large tables into smaller, related tables.

Advantages:
Reduces data duplication.
Ensures consistency and integrity of data.
Simplifies updates, deletions, and insertions.
Forms of Normalization:
1NF (First Normal Form): Ensure each column has atomic (indivisible) values.
2NF (Second Normal Form): Remove partial dependencies (non-primary attributes depending only on part of the primary key).
3NF (Third Normal Form): Remove transitive dependencies (non-key attributes depending on other non-key attributes).
BCNF (Boyce-Codd Normal Form): A stricter version of 3NF.
Example of Normalization:
Unnormalized Table (UNF):

Student_ID	Student_Name	Course_ID	Course_Name
1	Alice	101	Math
1	Alice	102	English
1NF:

Student_ID	Student_Name	Course_ID	Course_Name
1	Alice	101	Math
1	Alice	102	English
2NF: Split into two tables:

Students Table:
Student_ID	Student_Name
1	Alice
Courses Table:
Course_ID	Course_Name
101	Math
102	English
3NF: Ensure no transitive dependencies.




What are Delete, Truncate and DROP keywords?
How are they different from each other?



Command	Description	Key Difference
DELETE	Removes specific rows from a table based on a condition.	Can be rolled back (uses a WHERE clause).
TRUNCATE	Removes all rows from a table without logging individual row deletions.	Cannot be rolled back (faster than DELETE).
DROP	Removes the table, its structure, and all data.	Deletes the table permanently, along with constraints and indexes.
Examples:
DELETE:
sql
Copy
Edit
DELETE FROM employees WHERE department = 'HR';
TRUNCATE:
sql
Copy
Edit
TRUNCATE TABLE employees;
DROP:
sql
Copy
Edit
DROP TABLE employees;


What is Indexing? What is the advantage of indexing and what is the disadvantage?
How to create an index in SQL? Please write the query . Use the example of any table that you have used before.



An index is a database object that improves the speed of data retrieval. It works like a book's index, helping the database find rows faster.

Advantages of Indexing:
Speeds up SELECT queries and sorting operations.
Improves performance of queries involving WHERE and JOIN.
Disadvantages of Indexing:
Consumes additional storage space.
Slows down INSERT, UPDATE, and DELETE operations because the index must be updated.
How to Create an Index:
Example:

sql
Copy
Edit
CREATE INDEX idx_department ON employees(department);
Query Explanation: This creates an index on the department column of the employees table.
To create a unique index:

sql
Copy
Edit
CREATE UNIQUE INDEX idx_unique_email ON employees(email);




If we drop a table, does it also drop related objects like constraints, indexes, columns, default, views and sorted procedures?

Yes, when you drop a table, the following related objects are also dropped:

Constraints (like FOREIGN KEY, UNIQUE, and CHECK).
Indexes (both explicit and implicit indexes, such as those created for primary keys).
Columns (obviously, as the table itself is dropped).
Views (if they depend on the dropped table).
Stored Procedures (if they refer to the dropped table).
However:

The data within these objects is permanently lost unless previously backed up.
Dropping a table does not automatically remove any triggers or logs associated with it.
Example:

sql
Copy
Edit
DROP TABLE employees;
Use CASCADE to ensure all dependencies are removed:

sql
Copy
Edit
DROP TABLE employees CASCADE;

*/
