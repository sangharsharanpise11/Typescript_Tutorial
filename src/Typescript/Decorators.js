"use strict";
/*
   Decorators :  decorators are special kind of declaration that can be attached to classes, methods , properties or parameters to modify their behavior.
*/
Object.defineProperty(exports, "__esModule", { value: true });
function classLogger(constructor) {
    console.log("Cunstructor name: ", constructor.name); //
}
function getKeyDetails(target, key) {
    console.log("Property name : ", key); //
}
@classLogger
class CustomMaths {
    @getKeyDetails
    value1;
    value2;
    constructor(x, y) {
        this.value1 = x;
        this.value2 = y;
    }
}
var cm1 = new CustomMaths(10, 20);
// Property name :  value1 // it gives priority to property first
// Cunstructor name:  CustomMaths
//# sourceMappingURL=Decorators.js.map