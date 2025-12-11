"use strict";
// ENUM Data tyeps :
// - data types that allows you to define a set of named constants
Object.defineProperty(exports, "__esModule", { value: true });
var whoType;
(function (whoType) {
    whoType["student"] = "student";
    whoType["teacher"] = "teacher";
    whoType["labStaff"] = "labStaff";
    whoType["management"] = "management";
})(whoType || (whoType = {}));
var who;
who = whoType.teacher;
console.log(whoType.management);
var Roles;
(function (Roles) {
    Roles[Roles["admin"] = 0] = "admin";
    Roles[Roles["qa"] = 1] = "qa";
    Roles[Roles["decv"] = 2] = "decv";
    Roles[Roles["user"] = 3] = "user";
    Roles[Roles["manager"] = 4] = "manager";
})(Roles || (Roles = {}));
var userRole = Roles.qa;
console.log(userRole); //1
//# sourceMappingURL=EnumDataType.js.map