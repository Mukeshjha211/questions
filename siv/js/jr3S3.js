/* 

1) what is the difference between == And ===

Improved Answer:
== (Equality Operator): Compares two values for equality after converting them to a common type (type coercion).
Example:

javascript
Copy
Edit
console.log(1 == '1'); // Output: true (type coercion)
=== (Strict Equality Operator): Compares two values without type coercion. Both the value and type must be the same for it to return true.
Example:

javascript
Copy
Edit
console.log(1 === '1'); // Output: false (no type coercion)

2) What is the difference between null and undefined?

Improved Answer:
null:

Explicitly assigned to a variable to represent "no value" or "empty."
Example:
javascript
Copy
Edit
let x = null;
console.log(x); // Output: null
undefined:

Indicates that a variable has been declared but has not been assigned a value yet.
Example:
javascript
Copy
Edit
let y;
console.log(y); // Output: undefined

3) what will the output (true or false) of the following be?Explain why?

console.log(null === undefined)

console.log(null == undefined)

Correct Answer:
null === undefined evaluates to false

=== checks for strict equality, so both type and value must match. null is of type object, and undefined is of type undefined.
null == undefined evaluates to true

== performs type coercion and treats null and undefined as loosely equal.
Explanation:

javascript
Copy
Edit
console.log(null === undefined); // Output: false (different types)
console.log(null == undefined);  // Output: true (loose equality)


4)What is event bubbling and event capturing (Event Propagation)? what is the difference between them? Can you give a code example to explain how you can use event bubbling ?

Correct Answer:
Event Propagation refers to how events flow through the DOM hierarchy. It has two main phases:

Event Capturing (Trickling Phase):

The event starts from the root element and propagates down to the target element.
Event Bubbling (Bubble Phase):

The event starts at the target element and propagates up to the root.
Difference:

Capturing Phase: Event moves from parent to child.
Bubbling Phase: Event moves from child to parent.
Example: Using Event Bubbling:

javascript
Copy
Edit
document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked");
});

document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});
HTML:

html
Copy
Edit
<div id="parent">
  Parent
  <div id="child">Child</div>
</div>
Output:

Clicking the child will first log "Child clicked" and then "Parent clicked" (bubbling).


5)What is function currying? Can you create a curried function and explain?

Improved Answer:
Function Currying:

It is a technique where a function is transformed into a sequence of functions, each taking a single argument.
Example:

javascript
Copy
Edit
function add(a) {
  return function (b) {
    return a + b;
  };
}
const add5 = add(5);
console.log(add5(3)); // Output: 8
Explanation:

The add function returns another function that adds b to a. This makes it easy to create specialized functions like add5.


6) What is an IIFE (Immediately Invoked function expression)? Can you give an example?

Improved Answer:
IIFE:

A function that is executed immediately after it is defined.
Defined using the () syntax around the function and its invocation.
Example:

javascript
Copy
Edit
(function () {
  console.log("IIFE executed");
})(); // Output: IIFE executed
Why Use IIFE?

To avoid polluting the global scope.
Useful for creating private variables and functions.

*/
