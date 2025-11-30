/*

Difference between ‘==’ and’ ===’ ? (2)

Improved Answer:
Operator	Description	Example	Output
==	Checks for equality only in value.	'5' == 5	true
===	Checks for equality in value and type.	'5' === 5	false
Explanation:

== performs type coercion, converting operands to the same type before comparing.
=== does not perform type coercion, ensuring both value and type must match.
Examples:

javascript
Copy
Edit
console.log('5' == 5); // true (type coercion)
console.log('5' === 5); // false (type mismatch)
console.log(0 == false); // true (type coercion)
console.log(0 === false); // false (type mismatch)


Spread and rest operators
[a,...b,]=[1,2,3,4,5]

What are a and b values?

Correct Answer:
The spread/rest syntax unpacks elements in arrays or collects remaining elements.

a will hold the first value (1).
b will hold the remaining elements as an array ([2, 3, 4, 5]).
Correct Code and Output:

javascript
Copy
Edit
[a, ...b] = [1, 2, 3, 4, 5];
console.log(a); // 1
console.log(b); // [2, 3, 4, 5]



3. const fun = () => arguments.length;

console.log(fun(1,2));

What is the output?

Improved Answer:
Correct. Arrow functions do not have their own arguments object. Attempting to use arguments will throw a ReferenceError.

Example:

javascript
Copy
Edit
const fun = () => arguments.length; // ReferenceError: arguments is not defined
console.log(fun(1, 2));
To fix this, use a traditional function:

javascript
Copy
Edit
function fun() {
  return arguments.length;
}
console.log(fun(1, 2)); // 2

4. Let str=”JavaScript=Node=Express”;  replace “=” with “.”?

Correct Answer:
replace() only replaces the first occurrence. Use a regular expression with the g flag to replace all occurrences.

Correct Code:

javascript
Copy
Edit
let str = "JavaScript=Node=Express";
let result = str.replace(/=/g, ".");
console.log(result); // JavaScript.Node.Express


5. Reverse the string given str=”India” to "aidnI"

Correct Answer:
split() without a delimiter will not split the string into characters. Use an empty string "" as the delimiter.

Correct Code:

javascript
Copy
Edit
let str = "India";
let reversed = str.split("").reverse().join("");
console.log(reversed); // aidnI



6. Let arr=[7,8,9,10]

Write a function to check if the given number "n" exists in the array.
If present remove the number from the array , return the remaining array excluding the number else print element not present.



Example Input 1



arr=[7,8,9,10] , n=8



Output



arr=[7,9,10]



Example Input 2



arr=[7,8,9,10] , n=10



Output

"Element not present"


Improved Answer:
Correct Code:

function checkElementPresent(arr, n) {
  if (arr.includes(n)) {
    const index = arr.indexOf(n);
    arr.splice(index, 1); // Remove the element at the found index
    console.log(arr); // Remaining array
  } else {
    console.log("Element not present");
  }
}

// Example Input 1:
let arr1 = [7, 8, 9, 10];
checkElementPresent(arr1, 8); // Output: [7, 9, 10]

// Example Input 2:
let arr2 = [7, 8, 9, 10];
checkElementPresent(arr2, 11); // Output: "Element not present"

 */
