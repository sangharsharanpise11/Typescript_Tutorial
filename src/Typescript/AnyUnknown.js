"use strict";
// Any Data Type
// -  which allows a variable to hold any type of data.
// - if you are not sure about data type of variable you can use it.
// USE : 
// - when migrating js code to ts
// - when dealing with dynamic values from APIS.
// - when working with third - party libraries that lack type defination.
Object.defineProperty(exports, "__esModule", { value: true });
// var value :  string | number |string [] = "Sangharsha";
// var value : any = "Sangharsha";
// value = 100;
// value = ['sangh', 'ran']
// value = true;
// value = {}
//  Unknown Data Type : 
// - the unknown type in TS is similar to any , but its safer because it forces type checking before performing operations on the value.
// - whenever we use unknown have to check type
var value = "Sangharsha";
value = 100;
value = ['sangh', 'ran'];
value = true;
value = {};
value = "sangharsha ranpise";
if (typeof value == 'string') {
    console.log(value.toUpperCase());
}
//# sourceMappingURL=AnyUnknown.js.map