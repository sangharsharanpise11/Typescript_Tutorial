"use strict";
// Static Keyword :
// - use to define static property and methods.
// - memory efficiency : bind with class only not with class instance
// - utility methods
// - global constants
Object.defineProperty(exports, "__esModule", { value: true });
// Advantage ?
// how to use Static Keyword ?
// example
class Company {
    static name = "Google";
    static getName() {
        return "Sangharsha Ranpise is working for Noida";
    }
}
Math.random();
var c1 = new Company();
// console.log(c1.name); // it will not part of instance
console.log(Company.name); // it will part of class
// console.log(c1.getName()); // it will not part of instance
console.log(Company.getName()); // it will part of class
//Use : global things : constants, url, utility functions, regex fun,
//# sourceMappingURL=StaticKeyword.js.map