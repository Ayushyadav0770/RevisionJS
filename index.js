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

// ==================================== Primitive Data types ======================================
// Primitive data types are basic values that store a single peice of data directly, they are immutable.
// Number,boolean,String,undefined,null,BigInt.
// Non Primitive data types store complex values and can store multiple collection of data.
// Array,objects,Function.
