// Object Data Type - 
// - key - value pair

// var userData :{
//     name : string,
//     age : number,
//     company: string
// }={
//     name : "sangharsha",
//     age : 25,
//     company : "Google"
// }
// userData.name = "samantha";
// console.log(userData);

// instead of adding multiple undefined  use below code
// var userData :{
//     // name : string,
//     // age : number,
//     // company: string | undefined 

//     [key:string] : string |number |undefined
// }={
//     name : "sangharsha",
//     age : 25,
//     company : undefined
// }
// userData.company = "HCL"; 
// userData.city = "pune"; 
// console.log(userData);


// Nested object

var userData :{
    name : string,
    age : number,
    company: string, 
    address : {
       houseNo : string,
       sector: string,
       city: string
    }
}={
    name : "sangharsha",
    age : 25,
    company : "google",
    address : {
       houseNo : "house no : 204",
       sector: "B1",
       city: "pune"
    }
}
console.log(userData);