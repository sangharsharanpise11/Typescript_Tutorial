//  MOdule : 
// - self contained unit of code that encapsulates related functionalities, such as classes, functions and variables.

import type Types = require("./ModuleTypes/Types");
// import type userInfoType = require("./ModuleTypes/Types");

var userInfo : Types.userInfoType = {
    name : 'sangharsha',
    age: 32,
    email : 'sangh@test.com',
    password : '123456'
}
console.log(userInfo);
