"use strict";
// Getter and Setter : 
// you can update class properties while setting or getting properties.
Object.defineProperty(exports, "__esModule", { value: true });
class EmpInfo {
    name = "Sangharsha";
    email = "sang@gmail.com";
    get nameFun() {
        return "MS. " + this.name;
    }
    set emailFun(val) {
        this.email = "emp_" + val;
    }
}
var emp1 = new EmpInfo();
console.log(emp1.name);
console.log(emp1.nameFun);
emp1.emailFun = "sangharsha@gmail.com";
console.log(emp1.email);
//# sourceMappingURL=GetterSetter.js.map