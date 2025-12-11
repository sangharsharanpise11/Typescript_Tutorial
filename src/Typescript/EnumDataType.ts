// ENUM Data tyeps :
// - data types that allows you to define a set of named constants

enum whoType {
    student = "student",
    teacher = 'teacher',
    labStaff = 'labStaff',
    management = 'management'
}

var who : whoType.teacher;
who = whoType.teacher;
console.log(whoType.management);

enum Roles {
    admin,
    qa,
    decv,
    user,
    manager
}

var userRole: Roles =  Roles.qa;
console.log(userRole);//1
