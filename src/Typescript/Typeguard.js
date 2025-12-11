"use strict";
// Typeguard : 
// - Typeguard in TS is a techniq used to narrow down the type of a variable within a condition block.
Object.defineProperty(exports, "__esModule", { value: true });
// types of Typeguard: 
// 1. typeof : to check function parameters, variable
// 2. instanceof : to check class type
// 3. Custom Type : to check interface type
// Why Use Typeguards ?
// - provides better type safety
// - Apply conditions with data type
// - helps TS infer types automatically
//  1. typeof
let userData20 = "Sangharsha Ranpise.";
userData20 = true;
userData20 = 123;
// var userData22: userData | userInfo;
var userData22 = {
    name: 'sangharsha Ranpise',
    city: 'pune'
};
var userData21 = {
    id: 100,
    email: 'sangharsha@test.com'
};
function checkUserInfo(data) {
    if (data.name != undefined) {
        console.log('this is a user data');
    }
    else {
        console.log('this is a user info');
    }
}
checkUserInfo(userData22);
checkUserInfo(userData21);
//# sourceMappingURL=Typeguard.js.map