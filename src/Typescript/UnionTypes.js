"use strict";
// Union Types : 
// - what is union Types ?
// can have multiple data types with pipe
Object.defineProperty(exports, "__esModule", { value: true });
// - use union type with variable data type 
// - use union type with function return type.
// - use union type with function params type
// - type check with union type
var studentData = "SangharshA";
studentData = [];
studentData = 65656;
function fruitsData() {
    var item = 1;
    if (item > 1) {
        return ['apple', 'banana'];
    }
    else {
        return 'apple';
    }
}
console.log(fruitsData());
function studentInfo(name) {
    if (typeof name === 'string') {
        return "student name is " + name;
    }
    if (typeof name === 'number') {
        return "student age is " + name;
    }
}
console.log(studentInfo("sangharsha"));
console.log(studentInfo(32));
//# sourceMappingURL=UnionTypes.js.map