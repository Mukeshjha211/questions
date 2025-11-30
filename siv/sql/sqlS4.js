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
