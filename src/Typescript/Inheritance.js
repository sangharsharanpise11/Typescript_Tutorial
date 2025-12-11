"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Auth {
    login(name, password) {
        if (name && password) {
            return 'Student Login';
        }
        else {
            return 'Not Login';
        }
    }
}
class Student {
    result(marks) {
        if (marks > 35) {
            return 'Student Passed';
        }
        else {
            return 'Student Failed';
        }
    }
}
var s1 = new Student();
console.log(s1.result(65));
class Teacher {
    subject(subject) {
        return 'He teaches ' + subject;
    }
}
var T1 = new Teacher();
console.log(T1.subject("English"));
//# sourceMappingURL=Inheritance.js.map