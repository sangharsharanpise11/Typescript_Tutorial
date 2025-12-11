// Typeguard : 
// - Typeguard in TS is a techniq used to narrow down the type of a variable within a condition block.

// types of Typeguard: 
// 1. typeof : to check function parameters, variable
// 2. instanceof : to check class type
// 3. Custom Type : to check interface type

// Why Use Typeguards ?
// - provides better type safety
// - Apply conditions with data type
// - helps TS infer types automatically


//  1. typeof
let userData20: number | string | boolean = "Sangharsha Ranpise."
userData20=true;
userData20 = 123;

// if(typeof userData20 =="boolean"){
//     console.log('this is a boolean data type');
// }
// else if(typeof userData20 =="string"){
//     userData20
//     console.log('this is a string data type');
// }else{
//     console.log("this is a number");
// }

// function checkDataType(data:string | number){
//     if(typeof data =='number'){
//         console.log("this is a number");
//     }else{
//         console.log("this is a string");
//     }
// }

// checkDataType('sangharsha');
// checkDataType(123);

// 2. instanceof
// class Product21 {

// }
// var p1 = new Product21();

// class Order21 {

// }
// var o1 = new Order21();

// function checkDetails(data : Order21 | Product21 ){
//     if(data instanceof Order21){
//         console.log('this is a order');
//     }else{
//         console.log('this is a product');
//     }
// }
// checkDetails(p1);
// checkDetails(o1);

// 3. Cutom Types
interface userData {
    name: string,
    city: string
}
interface userInfo {
    id: number,
    email: string
}
// var userData22: userData | userInfo;
var userData22: userData | userInfo = {
    name: 'sangharsha Ranpise',
    city: 'pune'
}
var userData21: userData | userInfo = {
    id: 100,
    email: 'sangharsha@test.com'
}

function checkUserInfo(data: userData | userInfo) {
    if ((data as userData).name != undefined) {
        console.log('this is a user data');
    } else {
        console.log('this is a user info');
    }
}
checkUserInfo(userData22);
checkUserInfo(userData21);