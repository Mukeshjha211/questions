// Array => Data type hai jo multiple value store krta hai, just like integer, string objects, json...

// e.g of array => [] empty array, [1, 2, 3,], [1, 2, "mukesh", false];

// let numbers = [1, 2, 3, 4, 5];

// let fruits = ["mango", "guava", "apple"]

// console.log(numbers); // Output: [1, 2, 3, 4, 5]
// console.log(fruits);  // Output: ['apple', 'banana', 'cherry']

// let colors = ["red", "blue", "green"]; // array indexes starts from 0
// // console.log(colors);
// console.log(colors[0]); // Output: 'red'
// console.log(colors[2]); // Output: 'green'

// let arr = [1, 2, 3,4, 5, 'lsjfldsf', 'slfjdslfj', 'dslfjsdlfkj', 'fsdfjsdlfjs','d', 'd', 's', 'g','g', 'e'];

// let arr = [1, 2, 3, 4, 5];
//.length
// console.log(arr.length);

// push, pop, unshift , shift...
// push...

// arr.push(4);
// arr.pop(); // removed the last elements from the array
// console.log(arr)

// arr.unshift(10);
// // console.log(arr);
// arr.shift()
// console.log(arr)

// let arr = [1, 2, 3, 4, 5];
// let alphabet = ["a", "b", "c", "d", "e", "f"];
// console.log(arr[1], arr[2])
// console.log(alphabet.slice(1, 5)); //.slice('startIndex', 'endIndex')

// let arr = [1, 2, 3, 4, 5];

// console.log(arr.slice(1, 3)); // Output: [2, 3]

// arr.splice(2, 2, 6)
// arr.splice(2, 1, 6);          // [1, 2, 6, 4, 5]
// console.log(arr)

// splice working case -> (startndex, deleteCount, addNumber or insert);

// let arr = [1, 2, 3];
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// }

// let arr = [1, 2, 3];
// arr.forEach(element => {
//   console.log(element);
// });

// let arr = [1, 2, 3];
// let squared = arr.map(num => num ** 2);
// console.log(squared); // Output: [1, 4, 9]

// let arr = [5, 12, 8, 130];
// console.log(arr.find(num => num > 10));    // Output: 12
// console.log(arr.findIndex(num => num > 10)); // Output: 1

// let arr = [5, 12, 8, 130];
// let filtered = arr.filter(num => num > 10);
// console.log(filtered); // Output: [12, 130]

// let arr = [1, 2, 3];
// console.log(arr.includes(5)); // Output: true

// let arr = [3, 1, 4, 2];

// arr.sort((a, b) => a - b); // Ascending
// console.log(arr);          // Output: [1, 2, 3, 4]

// arr.sort((a, b) => b - a); // Descending
// console.log(arr);          // Output: [4, 3, 2, 1]

// Find Maximum
// let Arr = [5, 4, 7, 2, 6];

// let max = Arr[0];
// for (let i = 0; i < Arr.length; i++) {
//   if (Arr[i] > max) {
//     max = Arr[i];
//   }
// }

// console.log(max);

// Find minimum element
// let Arr = [5, 6, 2, 9, -2];

// let max = Arr[0];
// for (let i = 0; i < Arr.length; i++) {
//   if (Arr[i] < max) {
//     max = Arr[i];
//   }
// }

// console.log(max);

// function findPrimeNumber(n) {
//   let FindedprimeNumber = 0;
//   let isPrime = false;
//   let start = 3;
//   const findednumbers = [];
//   console.log("enters here..");
//   for (let i = 2; i < start; i++) {
//     console.log(start, i, "both values printing");
//     if (start % i === 0) {
//       console.log("not a prime number");
//     } else {
//       isPrime = true;
//     }
//   }
//   if (isPrime) {
//     findednumbers.push(start);
//     FindedprimeNumber++;
//   }
//   if (FindedprimeNumber === n) {
//     console.log(findednumbers, "getting logs");
//     return findednumbers;
//   }
//   start++;
// }

// console.log(findPrimeNumber(2));

// Finding all the subarrays
// let arr = [1, 2, 3, 4, 5];
// for (let i = 0; i < arr.length; i++) {
//   //   console.log(arr[i], "gettign i loop result");
//   for (let j = i; j < arr.length; j++) {
//     let subarray = []
//     for(let k = i; k<=j; k++){
//         subarray.push(arr[k])
//     }
//     console.log(subarray)
//   }
// }

// Highest sum in the subarray
// let arr = [5, 2, -4, -5, 3, -1, 2, 3, 1];
// let highestSum = 0;
// for (let i = 0; i < arr.length; i++) {
//   for (let j = i; j < arr.length; j++) {
//     let subarray = [];
//     let currentSum = 0;
//     for (let k = i; k <= j; k++) {
//       //   subarray.push(arr[k]);
//       currentSum += arr[k];
//     }
//     if (currentSum > highestSum) {
//       highestSum = currentSum;
//     }
//     // console.log(subarray);
//   }
// }
// console.log(highestSum);
