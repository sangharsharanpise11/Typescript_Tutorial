"use strict";
// NUll and Undefined
Object.defineProperty(exports, "__esModule", { value: true });
var data1 = null; // can have multiple data/values
var data2 = undefined; // can have multiple data/values
console.log(typeof data1); // object
console.log(typeof data2); // undefined
var login = true;
if (login) {
    data1 = "sangharsha";
}
data2 = "ranpise";
console.log(typeof data1); // string
console.log(typeof data2); // string
// BigInt
// var bigNumber = 9007199254740991;
// var x = 1;
// var y = 2;
// console.log(bigNumber + x);
// console.log(bigNumber + y);// will get same output here so
var bigNumber = 9007199254740991n;
var x = 1n;
var y = 2n;
console.log(bigNumber + x);
console.log(bigNumber + y);
// Symbol Data Type
var sym1 = Symbol();
var sym2 = Symbol();
var sym3 = Symbol("abc");
var sym4 = Symbol("abc");
console.log(sym1 == sym2); //false
console.log(sym3 == sym4); //false
const dId = Symbol('id');
const obj = {
    [dId]: 100,
    name: "sangharsha"
};
console.log(obj[dId]);
//# sourceMappingURL=Practical.js.map