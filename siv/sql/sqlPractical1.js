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
