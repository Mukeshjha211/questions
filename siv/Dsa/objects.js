// Objects
/* 
Definition:
An object is a collection of properties, where each property has a key (string) and a value.

*/

// let student = {
//   name: "rahul", // Key : "value" key-value-pair...
//   age: 24,
//   isStudent: true,
//   class: "8th",
// };
// console.log(student)

// Accessing properties
// console.log(student.name, student.age)

// Adding or Updating Properties:
// student.id = 5;
// student.language = "English";
// console.log(student)

// delete student.isStudent;
// delete student.id;
// delete student.language;
// console.log(student);

// Using object literals
// let person = {
//     name: "Alice",
//     age: 25,
//     isStudent: true,
//   };

//   console.log(person); // Output: { name: 'Alice', age: 25, isStudent: true }

// let student = {
//     name: "rahul", // Key : "value" key-value-pair...
//     age: 24,
//     isStudent: true,
//     class: "8th",
//   };

//   console.log(Object.keys(student));
//   console.log(Object.values(student))

// Nested, word nested means {{{Nested}}}

// let student = {
//   name: "ishwar",
//   class: 12,
//   subject: {
//     english: "Literature",
//     hindi: "premchand",
//     math: "discrete mathematics",
//     physics: "Dr. H.V verma",
//     chemistry: "S. Chand",
//   },
// }; // Nested Objects...

// // console.log(student.name);
// console.log(student.subject.physics)

// Greet Method have to teach after the function or function have to teach after this topic
let person = {
  name: "Ishwar",
  greet() { // Method
    console.log(`Hello, my name is ${this.name}`);
  },
};

person.greet(); // Output: Hello, my name is Alice
