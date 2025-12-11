"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
Generic :
    Generic in Typescript allow you to create reusable components that work with
    a variety of data types while maintaining type safety.
*/
// Problem 
function fruits(name) {
    return name;
}
console.log(fruits("apple"));
console.log(fruits(123));
console.log(fruits(true));
// Solution : input type, output type, and parameter type will be same here.
// type is maintaining here
function fruits11(name) {
    return name;
}
let fruitString = fruits11("apple");
let fruitNumber = fruits11(123);
let fruitBoolean = fruits11(true);
// With Any
function fruitsAny(name) {
    return name;
}
let anyFruit = fruitsAny("apple"); // type is any
let anyNum = fruitsAny(100); // type is any
let anyBool = fruitsAny(true); // type is any
// Generic with Array
function Users111(data) {
    // return data[1];
    return data;
}
let userCollection = Users111([10, 30, 40]);
console.log("userCollection : ", userCollection);
//# sourceMappingURL=Generic.js.map