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
