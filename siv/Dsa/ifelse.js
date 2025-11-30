// Let's start with first topic of if else...
// Start with at 0

// if = agar, yadi.. else = yaa, else if = yaa yadi,

// mukesh and rahul => mukesh = 5, rahul = 10 and baki = 1

// Comment

// let name = "aniket";
// if (name === "mukesh") {
//   console.log("5 choclate dene hai"); 
// } else if (name === "rahul") {
//   console.log("10 choclate dene hai");
// } else {
//   console.log("1 hi dena h");
// }

// Q1. Largest among 2 numbers

// let num1 = 50; // integer
// let num2 = "50"; // string
// if (num1 > num2) {
//     console.log(num1, "num1 is greater");
//   } else if (num1 === num2) {
//     console.log("dono barabar hai");
//   } else {
//     console.log(num2, "num2 is greater");
//   }

// role play operator, +, -, *, \, %
// sum = 2 + 2 = 4 sub = 4-2 = 2 mult = 4*2 = 8 div = 8/2 = 4, (mod = 8%2 = 0 remainder....), <, >, =

// Concepts of equal to operator, JS single = not allowed, == => compare teri values ko only... but yhi pr === => wo values k sath dataTypes v compare krta h...

// do operator ko sath m v use krte hai, kaise...
// <=, >= === && (And), || (Or)

// 60 < 60; // age > 18 And age < 60 => then, eligible, otherwise not eligible...
// 60 > 18;

// Case of And... jitne v condition hai sb true hona chahiye...
// let age = 18;

// if (age >= 18 && age <= 60) {
//   console.log("Aap eligible ho");
// } else {
//   console.log("Not Eligible because your age is not validated", age);
// }

// Case of Or... koi v ek true hona chahiye...
// kisi ne udhar => return krne aa rha h => mukesh rahu yaa rahul rahe dono m se jo v ho use paise de diyo...

// let name = "rahul";
// // let name2 = "mukesh"

// if (name === "rahul" || name === "mukesh") {
//   console.log("paise de do");
// }else {
//   console.log("paise mat do");
// }

// if, else if , else if , else if , else if, else => If else ladder...
// Ternary Operator

// if(fruit === 'apple'){
//     console.log('I wants to eat')
// }
// else {
//     console.log('I dont wants to eat')
// }

// let fruit = "apple";
// fruit === "apple" ? console.log("I wants to eat") : console.log("I dont wants to eat");

// let name = "ramesh";
// name === "mukesh" ? console.log("mukesh ko paise de do") : name === "rahul" ? console.log("rahul ko v paise de do") :  console.log("ise paise mt do")

// Switch cases...

// cases banata h or jo case true hota hai use execute kr deta h..

// switch(caseDecisionMaking){
//     case : {

//     }
//     case : {

//     }
//     case : {

//     }
//     default : {

//     }
// }

// break;

// let day = "january";

// switch (day) {
//   case "sunday": {
//     console.log("0 drive krna h");
//     break;
//   }
//   case "monday": {
//     console.log("10 drive krna h");
//     break;
//   }
//   case "tuesday": {
//     console.log("20 drive krna h");
//     break;
//   }
//   case "wednesday": {
//     console.log("30 drive krna h");
//     break;
//   }
//   case "thursday": {
//     console.log("40 drive krna h");
//     break;
//   }
//   case "friday": {
//     console.log("50 drive krna h");
//     break;
//   }
//   case "saturday": {
//     console.log("60 drive krna h");
//     break;
//   }
//   default: {
//     console.log("Input galat hai");
//     break;
//   }
// }
