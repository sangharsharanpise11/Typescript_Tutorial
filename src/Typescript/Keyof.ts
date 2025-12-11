/*
Keyof : it is used to get the keys of a type as a union of string.
        it is primarily used for type safety when working with objects.
*/

type PersonT={
  name:string,
  age:number,
  isEmp:boolean
}
let PersonData:PersonT={
  name:'Anil sidhu',
  age:30,
  isEmp:true
}
type PersonX=keyof PersonT;
// let PersonDataX:PersonX;

let PersonDataX:keyof PersonT;;
PersonDataX="name";
PersonDataX="age";
PersonDataX="isEmp";


// with obj
// how to use obj keys with keyof
let UserX:keyof typeof PersonData="name"