// Union Types : 
// - what is union Types ?
// can have multiple data types with pipe

// - use union type with variable data type 
// - use union type with function return type.
// - use union type with function params type
// - type check with union type

var studentData: string | number | [] = "SangharshA";
studentData = [];
studentData = 65656;

function fruitsData(): string | string[] |number { // return type of function
    var item = 1;
    if(item > 1){
        return ['apple', 'banana'];
    }else{
        return 'apple';
    }
}
console.log(fruitsData());

function studentInfo(name : string | string[] |number) {
    if(typeof name === 'string' ){
        return "student name is " + name;
    }

    if(typeof name === 'number' ){
        return "student age is " + name;
    }
}
console.log(studentInfo("sangharsha"));
console.log(studentInfo(32));
