/* 

What is BLOB and TEXT in MySQL?


BLOB (Binary Large Object):

Used to store binary data such as images, audio, and video files.
BLOB data is stored as raw binary data, meaning it does not undergo character encoding.
Types of BLOBs: TINYBLOB, BLOB, MEDIUMBLOB, LONGBLOB, based on storage size.
TEXT:

Used to store large amounts of text data.
TEXT data undergoes character encoding, making it suitable for storing textual content like articles or comments.
Types of TEXT: TINYTEXT, TEXT, MEDIUMTEXT, LONGTEXT, based on storage size.




How do you return a hundred books starting from 105th? Write the query. Make required assumptions.


Assume we have a table books with columns id, title, and author.

Query:

sql
Copy
Edit
SELECT * 
FROM books 
ORDER BY id ASC 
LIMIT 100 OFFSET 104;
ORDER BY id ASC: Orders books by id in ascending order.
LIMIT 100 OFFSET 104: Skips the first 104 rows and fetches the next 100 rows.




How would you select all the users, whose email id and phone number is NULL?


Assume a table users with columns email and phone.

Query:

sql
Copy
Edit
SELECT * 
FROM users 
WHERE email IS NULL AND phone IS NULL;
IS NULL: Checks if the column has a NULL value.




Write an SQL query to fetch five max salaries from a table.


Assume a table employees with columns id, name, and salary.

Query:

sql
Copy
Edit
SELECT DISTINCT salary 
FROM employees 
ORDER BY salary DESC 
LIMIT 5;
DISTINCT: Ensures no duplicate salaries.
ORDER BY salary DESC: Orders salaries in descending order.
LIMIT 5: Fetches the top 5 salaries.



How do you get the second last id without the max function?


Assume a table employees with a unique column id.

Query:

sql
Copy
Edit
SELECT id 
FROM employees 
ORDER BY id DESC 
LIMIT 1 OFFSET 1;
ORDER BY id DESC: Orders IDs in descending order.
LIMIT 1 OFFSET 1: Skips the first (largest) ID and fetches the second largest.



Write a query to find out the data between the age range of 25 to 35 from employee table?

Assume a table employees with a column age.

Query:

sql
Copy
Edit
SELECT * 
FROM employees 
WHERE age BETWEEN 25 AND 35;
BETWEEN 25 AND 35: Selects rows where the age is within the range of 25 to 35 (inclusive).

*/
