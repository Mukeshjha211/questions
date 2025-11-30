// 12. Determine the type of triangle based on its sides (equilateral, isosceles, or scalene).

// Triangle => 3side

/*
There are 3 types of triangle
1. equilateral Triangle, => The triangle whose 3 sides are equal. 3cm , 3cm, 3cm 
2. isosceles Triangle, => The triangle whose 2 sides are equal. 3cm , 3cm, 2cm 
3. scalene Triangle => The triangle whose all sides are different. 2cm , 3cm, 4cm 
*/

let side1 = 5;
let side2 = 5;
let side3 = 4;

if (side1 === side2 && side2 === side3 && side3 === side1) {
  console.log("Equilatreal triangle");
} else if (side1 !== side2 && side2 !== side3 && side3 !== side1) {
  console.log("scalene triangle");
} else if (side1 === side2 || side2 === side3 || side3 === side1) {
  console.log("isoscelese triangle");
} else {
  console.log("undefined triangle");
}
