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
