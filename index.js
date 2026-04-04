// var is a function scoped variable means it can be accessible inside whole function.
// function defVar(){
//     // let a = "Ayush";
//     if(true){
//         var b = "magan"
//     }
//     console.log(b)
// }

// defVar();

// let is a block scoped variable which is accesible inside its particular block.
// function defLet(){
// if(true){
//     let a =" ayush";
// }
//  console.log(a)
// }

// defLet();

// Global Variable
// let name = "Jethalal";

// if(true){
//     console.log(name);
// }


// ======================== Temporal Dead zone ==================================
// console.log(firstname);
// var firstname = "Ayush";

// so behind the scene what happen is declaration is moved to the top of their block.
// var naam;
// let naam = undefined;
// So when you will try to access the naam variable so it will not give an error it will simply 
// display undefined. But if you will try this using let and const so it will give an reference error
// cannot access variable before initialization.
// console.log(naam);
// normal initialization 
// naam = "ayush";
// let naam = "ayush";


// ======================== Data Types in JS =======================================

// There are 2 types of data types **Primitive and Reference Type (Non-primitive type).**

// ### Primitive Data Types

// Primitive data type is a simple value that is stored directly in memory, when you copy it you get a seperate copy changing one does not affect other
// For ex:- You have box 1 = 10; you create another box 2 = box1;

//                Now if you update box 2 = 20; so it will not affect other means box 1 will be still 10.

// ### Non-Primitive Data type

// Non primitive data type is a value that is stored as a reference, so when you copy it does not create a seperate copy it share the same reference(connection), changing one also affect other.

// let obj1 = { name: "Ayush" };
// let obj2 = obj1;

// [obj2.name](http://obj2.name/) = "Rahul";

// console.log([obj1.name](http://obj1.name/)); // Rahul 😲

// > “Dynamic Typing:- Js does not include static typing JS has dynamic typing which means you can change the data because of dynamic data types”.
// > 

// ### 🔁 Type Coercion (Auto-Conversion)

// JavaScript auto-converts types in some operations:

// If you have + operator and operand has a string than number will be converted to string.

// If you have string but the operator is - then string will be converted to number.

// "5" + 1 // "51" → number converted to string
// "5" - 1 // 4 → string converted to number
// true + 1 // 2
// null + 1 // 1
// undefined + 1 // NaN

// ### 🔦 Truthy and Falsy Values

// ***Falsy values:***
// false , 0 , "" , null , undefined , NaN

// ***Everything else is truthy, including:***
// "0" , "false" , [] , {} , function(){}
// Example:

// if ("0") {
// console.log("Runs"); // "0" is a non-empty string = truthy
// }

// ### 🧪 NaN – Not a Number

// ***typeof NaN // "number”***

// Even though it means “Not a Number”, NaN is actually of type number .
// This is because operations like 0 / 0 or parseInt("abc") still produce a numeric result —
// just an invalid one.

// ====================================== Operators =======================================

// 🔄 Chapter 3: Operators

// (JavaScript – Learn Everything Series by Sheryians Coding School)

// 🔧 What are Operators?
// Operators are special symbols or keywords in JavaScript used to perform operations on values
// (operands).
// You’ll use them in calculations, comparisons, logic, assignments, and even type checks.
// Think of them as the verbs of your code — they act on data.

// ## 🔄 Chapter 3: Operators

// (JavaScript – Learn Everything Series by Sheryians Coding School)

// 🔧 What are Operators?
// Operators are special symbols or keywords in JavaScript used to perform operations on values
// (operands).
// You’ll use them in calculations, comparisons, logic, assignments, and even type checks.
// Think of them as the verbs of your code — they act on data.

// ### ➕ Arithmetic Operators
// Used for basic math.

// - // addition
// - // subtraction
// - // multiplication
// 28/06/2025, 15:10 Complete JS Course Syllabus

// Example:

// - + // addition
// - - // subtraction
// - * // multiplication
// - / // division
// - % // modulus (remainder)
// - ** // exponentiation (power)

// Example :-
// let a = 10, b = 3;
// console.log(a + b); // 13
// console.log(a % b); // 1
// console.log(2 ** 3); // 8

// ### 🧮 Assignment Operators
// Assign values to variables.

// = // assigns value
// += // a += b => a = a + b
// -= // a -= b
// *=, /=, %=

// Ex:-
// let score = 5;
// score += 2; // score = 7

// ### 🧾 Comparison Operators
// Used in condition checks.

// == // equal (loose)
// === // equal (strict – value + type)
// != // not equal (loose)
// !== // not equal (strict)

// > < >= <=
// > 

// Example:-

// console.log(5 == "5"); // true
// console.log(5 === "5"); // false

// ### ✅ Logical Operators
// Used to combine multiple conditions.

// && // AND – both must be true
// || // OR – either one true
// ! // NOT – negates truthiness

// Example:

// let age = 20, hasID = true;
// if (age >= 18 && hasID) {
// console.log("Allowed");
// }

// ### 🌀 Unary Operators
// Used on a single operand.

// - // tries to convert to number
// - // negates
// ++ // increment
// -- // decrement
// typeof // returns data type

// Example:-

// let x = "5";
// console.log(+x); // 5 (converted to number)

// ### ❓ Ternary Operator (Conditional)
// Shorthand for if...else

// condition ? valueIfTrue : valueIfFalse

// Example:

// let score = 80;
// let grade = score > 50 ? "Pass" : "Fail";

// ### 🧪 typeof Operator

// typeof 123 // "number"
// typeof "hi" // "string"
// typeof null // "object" (JS bug)
// typeof [] // "object"

// typeof {} // "object"
// typeof function(){} // "function"
