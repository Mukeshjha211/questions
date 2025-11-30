// sqlS1.js

/*
What is Sequelize and why it is used

Answer:
Sequelize is an Object-Relational Mapping (ORM) library for Node.js. It helps interact with SQL databases (like MySQL, PostgreSQL, SQLite) using JavaScript instead of writing raw SQL queries.
Why is Sequelize used?
Simplifies Database Queries: You can use JavaScript methods to perform CRUD operations instead of writing complex SQL queries.
javascript
Copy
Edit
User.findAll({ where: { age: 25 } });
Database Abstraction: It abstracts database specifics, making it easier to switch between databases (e.g., MySQL to PostgreSQL).
Supports Migrations: You can version control your database schema using Sequelize migrations.
Associations: Sequelize simplifies managing relationships between tables (e.g., one-to-one, one-to-many, many-to-many).
Validation: Built-in validations for models, reducing manual code.



Why you are using MySql and why not NoSQL in the project?

Answer:
The choice between MySQL and NoSQL depends on the project requirements.

Why use MySQL?
Structured Data:

MySQL is a relational database, ideal for structured data with fixed schema.
Example: Invoicing systems, e-commerce databases, etc.
Complex Queries:

SQL supports complex joins, aggregations, and transactions, which are harder to implement in NoSQL.
Data Integrity:

MySQL enforces data consistency through ACID compliance, ensuring transactions are reliable.
Relational Models:

If your project involves relationships (e.g., users and their orders), MySQL is a better choice.
Why not NoSQL?
Unstructured Data: NoSQL is suitable for unstructured or semi-structured data, like logs, real-time analytics, and document storage.
Dynamic Schema: If the data structure frequently changes, NoSQL might be a better fit.
Example Scenarios:
Use MySQL for applications like banking, inventory management, or HR systems.
Use NoSQL for applications like social networks, IoT, or real-time chat systems.



What are views in MqSql?


Answer:
A view is a virtual table in MySQL. It does not store data itself but displays data from one or more tables based on a predefined SQL query.
Advantages of Views:
Simplifies Queries: Complex queries can be stored as views and reused.
Data Security: Restrict user access by showing only specific columns or rows via views.
Readability: Improves query readability by abstracting complex joins and filters.
Example of a View:
sql
Copy
Edit
CREATE VIEW user_orders AS
SELECT users.name, orders.total_amount
FROM users
JOIN orders ON users.id = orders.user_id;

-- Use the view:
SELECT * FROM user_orders;



How to connect sequelize to database?

Answer:
To connect Sequelize to a database, follow these steps:

Install Sequelize and the Database Driver:

bash
Copy
Edit
npm install sequelize mysql2
Import Sequelize:

javascript
Copy
Edit
const { Sequelize } = require('sequelize');
Create a Sequelize Instance:

javascript
Copy
Edit
const sequelize = new Sequelize('database_name', 'username', 'password', {
  host: 'localhost',
  dialect: 'mysql', // Change to 'postgres', 'sqlite', etc., if needed
});
Test the Connection:

javascript
Copy
Edit
sequelize.authenticate()
  .then(() => console.log('Connection has been established successfully.'))
  .catch(err => console.error('Unable to connect to the database:', err));
Define Models:

javascript
Copy
Edit
const User = sequelize.define('User', {
  name: { type: Sequelize.STRING },
  email: { type: Sequelize.STRING },
});

// Sync models with the database
sequelize.sync();
Run Queries:

javascript
Copy
Edit
User.create({ name: 'Alice', email: 'alice@example.com' });
*/

// sqlS2

/* 

What are joins ? Explain the different types of joins and their uses?


Joins:
Joins are SQL operations used to combine rows from two or more tables based on a related column. They are essential for querying relational databases to fetch data spread across multiple tables.

Types of Joins:
Inner Join:

Fetches only the rows where there is a match in both tables.
Use Case: Retrieve data with strict relationships, e.g., orders with valid customers.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
INNER JOIN orders ON customers.id = orders.customer_id;
Left Join (or Left Outer Join):

Returns all rows from the left table and the matching rows from the right table. If no match, NULL is returned for the right table’s columns.
Use Case: Fetch customers even if they haven’t placed any orders.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id;
Right Join (or Right Outer Join):

Returns all rows from the right table and the matching rows from the left table. If no match, NULL is returned for the left table’s columns.
Use Case: Retrieve all orders, even if they don’t have a matching customer.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
RIGHT JOIN orders ON customers.id = orders.customer_id;
Full Outer Join:

Returns rows when there is a match in either table or no match. Non-matching rows will have NULLs for the missing columns.
Use Case: Identify discrepancies between two datasets.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
FULL OUTER JOIN orders ON customers.id = orders.customer_id;
Cross Join:

Produces a Cartesian product of the two tables (combines every row of the first table with every row of the second table).
Use Case: Generate all possible combinations, like matching each product with every category.
sql
Copy
Edit
SELECT products.name, categories.name
FROM products
CROSS JOIN categories;


What are MySQL Triggers? Watch this video and explain it in your own words here.


Triggers:
A trigger is a predefined SQL code block that automatically executes in response to specific database events like INSERT, UPDATE, or DELETE.

Uses of Triggers:
Automate Tasks: Automatically update related tables or log data.
Data Validation: Enforce data integrity by checking values before insertion.
Auditing: Keep track of changes in the database for monitoring purposes.
Example of a Trigger:
Automatically log changes made to the employees table:

sql
Copy
Edit
CREATE TRIGGER after_employee_update
AFTER UPDATE ON employees
FOR EACH ROW
INSERT INTO employee_logs(employee_id, old_salary, new_salary, updated_at)
VALUES (OLD.id, OLD.salary, NEW.salary, NOW());
Explanation:
AFTER UPDATE: Trigger runs after an update operation.
FOR EACH ROW: Executes for each affected row.
Logs the employee_id, old and new salary, and timestamp.



What is Sharding in SQL? Go through this video and answer in your own words and explain it in your own words here.


Sharding:
Sharding is the process of splitting a large database into smaller, faster, and more manageable pieces called shards. Each shard contains a subset of the data, distributed across multiple servers.

Why Use Sharding?
Performance: Reduces load on a single server by distributing queries across shards.
Scalability: Allows horizontal scaling by adding more servers.
Availability: If one shard fails, others continue to function.
Example of Sharding:
A large e-commerce platform splits customers into shards based on their geographic location:

Shard 1: Customers from North America.
Shard 2: Customers from Europe.
Shard 3: Customers from Asia.
Querying becomes faster because only a specific shard is accessed.


What is BLOB -> First watch this video and then go through this answer and explain it in your own words here.
What is BLOB in MySQL? Watch this video and explain it in your own words here.

BLOB (Binary Large Object):
A BLOB is a data type in SQL used to store large binary objects like images, videos, audio files, or any unstructured binary data.

Characteristics of BLOB:
Storage: Can store binary data up to several gigabytes.
Types in MySQL:
TINYBLOB: Small binary data (up to 255 bytes).
BLOB: Medium-sized binary data (up to 65 KB).
MEDIUMBLOB: Larger binary data (up to 16 MB).
LONGBLOB: Very large binary data (up to 4 GB).
Example of Using a BLOB in MySQL:
Store and retrieve an image:

sql
Copy
Edit
CREATE TABLE images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    img_data BLOB
);

-- Insert binary data
INSERT INTO images (img_data) VALUES (LOAD_FILE('/path/to/image.jpg'));

-- Retrieve binary data
SELECT img_data FROM images WHERE id = 1;


*/

//sqlS3

/*

What are JOINS?Explain each of the 4 joins.


Joins are SQL operations used to combine rows from two or more tables based on a related column between them. They are primarily used to fetch data that is distributed across multiple related tables in a relational database.

4 Types of Joins:
Inner Join:

Returns rows where there is a match in both tables.
Use Case: Retrieve data with strict relationships (e.g., customers who have placed orders).
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
INNER JOIN orders ON customers.id = orders.customer_id;
Left Join (Left Outer Join):

Returns all rows from the left table and matching rows from the right table. Non-matching rows from the right table return NULL.
Use Case: Fetch all customers, even if they haven’t placed orders.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id;
Right Join (Right Outer Join):

Returns all rows from the right table and matching rows from the left table. Non-matching rows from the left table return NULL.
Use Case: Retrieve all orders, even if they don’t have an associated customer.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
RIGHT JOIN orders ON customers.id = orders.customer_id;
Full Outer Join:

Returns rows when there is a match in either table. Non-matching rows in both tables return NULL for the missing values.
Use Case: Combine data from two tables, showing matches and unmatched rows.
sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
FULL OUTER JOIN orders ON customers.id = orders.customer_id;
SQL Query to Demonstrate Joins:
Given two tables:

Customers:

id	name
1	Alice
2	Bob
3	Charlie
Orders:

id	customer_id	total_amount
101	1	500
102	2	300
Inner Join:

sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
INNER JOIN orders ON customers.id = orders.customer_id;
Result:

name	total_amount
Alice	500
Bob	300
Left Join:

sql
Copy
Edit
SELECT customers.name, orders.total_amount
FROM customers
LEFT JOIN orders ON customers.id = orders.customer_id;
Result:

name	total_amount
Alice	500
Bob	300
Charlie	NULL



What are constraints in SQL? Explain 5 of them.


Constraints are rules applied to table columns to ensure data accuracy and integrity. They define the rules for what data can or cannot be stored in a column.

5 Types of Constraints:
NOT NULL Constraint:

Ensures that a column cannot have NULL values.
Example:
sql
Copy
Edit
CREATE TABLE employees (
    id INT NOT NULL,
    name VARCHAR(50) NOT NULL
);
UNIQUE Constraint:

Ensures all values in a column are unique (no duplicates).
Example:
sql
Copy
Edit
CREATE TABLE products (
    product_id INT UNIQUE,
    product_name VARCHAR(50)
);
PRIMARY KEY Constraint:

Uniquely identifies each row in a table. Combines NOT NULL and UNIQUE.
Example:
sql
Copy
Edit
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(50)
);
FOREIGN KEY Constraint:

Links a column in one table to the primary key of another table.
Example:
sql
Copy
Edit
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);
CHECK Constraint:

Ensures values in a column meet a specific condition.
Example:
sql
Copy
Edit
CREATE TABLE employees (
    id INT,
    age INT CHECK (age >= 18)
);




What is UNIQUE constraint?


The UNIQUE constraint ensures that all values in a column are distinct (no duplicates). It allows NULL values, but only one NULL per column.

Example:
sql
Copy
Edit
CREATE TABLE emails (
    email_id INT UNIQUE,
    email_address VARCHAR(100)
);



What are primary keys and foreign keys.When to use what ? Explain with an example.


Primary Key:
Uniquely identifies each row in a table.
Combines NOT NULL and UNIQUE constraints.
Each table can only have one primary key.
Used to identify each row in the table.
Foreign Key:
Links one table to another by referencing the primary key of another table.
Helps maintain referential integrity.
Example of Primary and Foreign Key:
Customers Table:

customer_id	name
1	Alice
2	Bob
Orders Table:

order_id	customer_id	amount
101	1	500
102	2	300
In Customers, customer_id is the primary key.
In Orders, customer_id is the foreign key that references Customers.
sql
Copy
Edit
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    name VARCHAR(50)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    amount DECIMAL(10, 2),
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);





What is the difference betwen primary key and unique key?


Primary Key	Unique Key
Ensures row uniqueness.	Ensures column value uniqueness.
Cannot contain NULL values.	Allows one NULL value.
Only one primary key per table.	Can have multiple unique keys.
Combines NOT NULL and UNIQUE.	Only enforces UNIQUE.
Example:
sql
Copy
Edit
CREATE TABLE users (
    user_id INT PRIMARY KEY, -- Primary Key
    email VARCHAR(100) UNIQUE -- Unique Key
);


*/

// sqlS4

/* 

What is a subquery? What are its various types?


A subquery is a query nested inside another SQL query. It is used to perform operations that depend on the result of another query. Subqueries are enclosed in parentheses and can appear in SELECT, FROM, WHERE, or HAVING clauses.

Types of Subqueries:
Single-Row Subquery:

Returns a single row with one or more columns.
Example:
sql
Copy
Edit
SELECT name 
FROM employees 
WHERE salary = (SELECT MAX(salary) FROM employees);
Use Case: Fetch the employee with the highest salary.
Multi-Row Subquery:

Returns multiple rows, usually used with IN, ANY, or ALL.
Example:
sql
Copy
Edit
SELECT name 
FROM employees 
WHERE department_id IN (SELECT department_id FROM departments WHERE location = 'New York');
Use Case: Find employees in New York-based departments.
Correlated Subquery:

Refers to columns from the outer query, evaluated row by row.
Example:
sql
Copy
Edit
SELECT e1.name 
FROM employees e1
WHERE e1.salary > (SELECT AVG(e2.salary) FROM employees e2 WHERE e1.department_id = e2.department_id);
Use Case: Get employees earning above the department’s average salary.
Nested Subquery:

A subquery inside another subquery.
Example:
sql
Copy
Edit
SELECT name 
FROM employees 
WHERE department_id = (
    SELECT department_id 
    FROM departments 
    WHERE location = 'California'
);
Use Case: Find employees working in California.
Example Use Case for Subquery:
Scenario: Fetch all employees who earn more than the average salary of their respective departments.

sql
Copy
Edit
SELECT name 
FROM employees e1
WHERE salary > (
    SELECT AVG(salary) 
    FROM employees e2 
    WHERE e1.department_id = e2.department_id
);


Can you give an example where you might use subquery





What is the use of UNION keyword in SQL? Write an example query.


The UNION keyword combines the results of two or more SELECT statements into a single result set, removing duplicate rows by default.

Rules for UNION:
Each query must have the same number of columns.
The columns must have compatible data types.
The column order must be the same.
Example:
sql
Copy
Edit
SELECT name, email FROM customers
UNION
SELECT name, email FROM employees;
Use Case: Retrieve a combined list of names and emails from customers and employees without duplicates.

Difference Between UNION and UNION ALL:
UNION: Removes duplicates.
UNION ALL: Includes duplicates.
Example of UNION ALL:

sql
Copy
Edit
SELECT name, email FROM customers
UNION ALL
SELECT name, email FROM employees;



What are Entities and Relationship (ER)?
What are the differents types of relationships which are there?
Can you make an ER Diagram of any one of your past projects and explain it and explain how you handled all the different types of relationship as mentioned above?


Entities and Relationships are key concepts in an Entity-Relationship (ER) Model, which is used to design relational databases.

Entities:

Represent objects or things in the database, such as Customers, Orders, or Products.
Entities have attributes, such as Customer ID, Name, and Email.
Relationships:

Define how entities are associated with each other.
Example: Customers place Orders (a relationship).
4 Types of Relationships:
One-to-One (1:1):

Each row in Table A relates to one and only one row in Table B.
Example: A person has one passport.
Implementation: Use a UNIQUE foreign key.
sql
Copy
Edit
CREATE TABLE passport (
    passport_id INT PRIMARY KEY,
    person_id INT UNIQUE
);
One-to-Many (1:N):

Each row in Table A relates to multiple rows in Table B.
Example: A customer places multiple orders.
Implementation: Use a foreign key.
sql
Copy
Edit
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
Many-to-Many (M:N):

Multiple rows in Table A relate to multiple rows in Table B.
Example: Students enroll in multiple courses.
Implementation: Use a junction table.
sql
Copy
Edit
CREATE TABLE student_course (
    student_id INT,
    course_id INT,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);
Self-Referencing:

An entity relates to itself.
Example: Employees report to other employees (manager hierarchy).
Implementation: Use a foreign key pointing to the same table.
sql
Copy
Edit
CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    manager_id INT,
    FOREIGN KEY (manager_id) REFERENCES employees(employee_id)
);
4. ER Diagram of a Past Project
Example: E-Commerce Application

Entities and their Relationships:

Users (user_id, name, email) – One-to-Many with Orders.
Products (product_id, product_name, price) – Many-to-Many with Orders (through OrderDetails).
Orders (order_id, user_id, order_date) – Many-to-One with Users and Many-to-Many with Products.
OrderDetails (order_id, product_id, quantity) – Junction Table for Many-to-Many.
ER Diagram Explanation:
Users Table:

Primary Key: user_id.
Relationship: Users place multiple Orders.
Products Table:

Primary Key: product_id.
Relationship: Products appear in multiple Orders.
Orders Table:

Primary Key: order_id.
Relationships:
Orders belong to a single User.
Orders contain multiple Products.
OrderDetails Table:

Contains order_id, product_id, and quantity.
Primary Key: Composite (order_id, product_id).
SQL Implementation of Relationships in the E-Commerce System:
sql
Copy
Edit
CREATE TABLE users (
    user_id INT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50)
);

CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(50),
    price DECIMAL(10, 2)
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    user_id INT,
    order_date DATE,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE order_details (
    order_id INT,
    product_id INT,
    quantity INT,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES orders(order_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);
By designing relationships this way, the database handles 1:1, 1:N, and M:N relationships effectively.

*/

// sqlS5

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

// SqlPractical1

/*

Write a Query to display the number of employees working in each region? 


We assume there is a table employees with columns employee_id, region.

Query:

sql
Copy
Edit
SELECT region, COUNT(employee_id) AS employee_count 
FROM employees 
GROUP BY region;
COUNT(employee_id) counts the number of employees in each region.
GROUP BY region groups the employees by their region.



Write SQL query to fetch employee names having a salary greater than or equal to 20000 and less than or equal 10000.


This query has conflicting conditions, as a salary cannot simultaneously be greater than or equal to 20,000 and less than or equal to 10,000. Correcting it to fetch employees with salary between 10,000 and 20,000.

Corrected Query:

sql
Copy
Edit
SELECT empName 
FROM employees 
WHERE salary BETWEEN 10000 AND 20000;


Given a table Employee having columns empName and empId, what will be the result of the SQL query below? select empName from Employee order by 2 asc;


The query orders by the second column in the result set. Since ORDER BY uses column position when a number is provided:

If the table Employee has only two columns (empName and empId), ORDER BY 2 means sorting by empId in ascending order.



How to delete a column in SQL? Please write the query.


To delete a column, use the ALTER TABLE statement with the DROP COLUMN clause.

Query:

sql
Copy
Edit
ALTER TABLE table_name 
DROP COLUMN column_name;
Example:

sql
Copy
Edit
ALTER TABLE employees 
DROP COLUMN age;
Deletes the age column from the employees table.


How to find the nth highest salary in SQL?


To find the nth highest salary, use LIMIT and OFFSET.

Example: Find the 3rd highest salary:

sql
Copy
Edit
SELECT DISTINCT salary 
FROM employees 
ORDER BY salary DESC 
LIMIT 1 OFFSET 2;
ORDER BY salary DESC: Orders salaries in descending order.
LIMIT 1 OFFSET 2: Skips the first two salaries and fetches the third.





How to add a new column in SQL?



To add a column, use the ALTER TABLE statement with the ADD clause.

Query:

sql
Copy
Edit
ALTER TABLE table_name 
ADD column_name data_type;
Example:

sql
Copy
Edit
ALTER TABLE employees 
ADD department VARCHAR(50);
Adds a new column department to the employees table.


Write a Query to display odd records from student table?


Assume there is a unique column id in the student table.

Query:

sql
Copy
Edit
SELECT * 
FROM student 
WHERE id % 2 = 1;
This fetches records with odd id values.




How to fetch alternate records from a table?


Alternate records can be fetched using a row numbering mechanism (ROW_NUMBER() in modern SQL).

Query:

sql
Copy
Edit
WITH CTE AS (
    SELECT *, ROW_NUMBER() OVER (ORDER BY id) AS row_num 
    FROM employees
)
SELECT * 
FROM CTE 
WHERE row_num % 2 = 1;
This query uses a common table expression (CTE) to assign row numbers and fetch alternate rows.



Write a Query to display employee details belongs to ECE department?


Assume there is a column department in the employees table.

Query:

sql
Copy
Edit
SELECT * 
FROM employees 
WHERE department = 'ECE';
This fetches details of employees in the "ECE" department.

*/
