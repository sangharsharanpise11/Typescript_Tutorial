/*
  Index Signature : it allows you to define obj with dynamic keys while specifying the type of their values.
*/
// Scenario 1 : all are not mandatory
type userDataType={
    [key:string]:number | string
}
var userData : userDataType={
    mobile:9999,
    id:10,
    marks:90,
    age:40,
    semester:3,
    name:'anil'
}

// Scenario 2 : some keys are important / mandatory
type userDataTypeNew = {
    name:string,
    id:number,
    mobile:number,
    readonly [key: string]: number | string
}

var userDataNew: userDataTypeNew = {
    name: 'anil',
    mobile: 9999,
    id: 10,
    marks:90,
    age:40,
    semester:3,
}
// userDataNew.city = "Pune"; // it will work add but shows error here
console.log(userDataNew);
