//Intersection Types : 
// - what is intersection ?
    // intersection types allows you to combine multiple types into one.
// - how to use it with type
// - how to use it with interface

//1. With Type
// type personTA = {name:string};
// type personTB = {age:number};
// type personTC = personTA & personTB

//2. With Interface
interface personTA  {name:string};
interface personTB {age:number};
type personTC = personTA & personTB

var PersonDataA = {
    name: 'sangharsha'
}
var PersonDataB = {
    age: 32
}

var PersonDataC : personTC = {
    name: 'sangharsha',
    age:32
}