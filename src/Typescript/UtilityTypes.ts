/*
   Utility Tyes: in TS Utility Types are built-in types that help transform
    or manipulate other types in a convenient way.
   1. Partial : 
   2. Required :
   3. ReadOnly :
   4. Pick : 
   5. Omit : 
   6. Exclude :
   7. Extract : 
   8. NanNullable : 
   9. Record : 
*/
interface CollegeType{
    name:string,
    location:string,
    students:number,
    branch:number
} 
// 1. Partial : all properties are optional 
var CollegeData1:Partial<CollegeType>={
    name:'iit delhi',
    location:'delhi',
    // students:1000
}
//Partial with function : all properties are optional but it will accept only CollegeType properties. 
function getCollegeData(data:Partial<CollegeType>){
   return data;
}
getCollegeData({name:'iit bombay',location:'bombay'}) 

// 2. Required : all properties are required even if you have any optional property in interface
function getCollegeData2(data:Required<CollegeType>){
    return data
}

getCollegeData2({name:'iit bombay',location:'bombay',students:30,branch:3}) 

// 3. ReadOnly : to freeze properties so nobody can change that.
var CollegeData4:Readonly<CollegeType>={
    name:'iit delhi',
    location:'delhi',
    students:400,
    branch:5
}
// CollegeData4.name="iit gurgaon";//
console.log("Readonly : " , CollegeData4);

// 4. Pick : if you want to pick / use only limited properties
var CollegeData5:Pick<CollegeType, 'name' | 'location'>={
    name:'iit delhi',
    location:'delhi',
}
CollegeData5.name="iit gurgaon";
console.log("Pick : " , CollegeData5);

// 5. Omit : we can omit/ ignore/ remove property with this
var CollegeData6:Omit<CollegeType,'students'| 'branch'>={
    name:'iit delhi',
    location:'delhi',
    // students:1000 // give error for this
}
console.log("Omit : " , CollegeData6);

// 6. Exclude : we can exclude/ ignore/ remove property with this
type APIStatus="loading" | 'error' | 'pending' | 'success';
var APICall:Exclude<APIStatus,'pending'>='success';
APICall="loading";
// APICall="pending";// will not allow

// 7. Extract : we can extract properties from type
var APICall2:Extract<APIStatus,'error'| 'success'>;
APICall2='error';
APICall2='success';
// APICall2='pending';//will not allow

// 8. NanNullable : null and undefined should not be there
type RandomType=string | number | undefined | null | string[];
var randomData:NonNullable<RandomType>=20;
var randomData:NonNullable<RandomType>="hello";
// var randomData:NonNullable<RandomType>=null; // will not allow
// var randomData:NonNullable<RandomType>=undefined; // will not allow


// 9 . Record : 
/*
    You're getting "Manager" because TypeScript only checks types at compile time, not at runtime.
    JavaScript (runtime) does not enforce types, so invalid assignments still work unless TypeScript stops the build.
*/
type SiteRole = 'Admin' | 'user' | 'guest'
var siteRoleOption:SiteRole='Admin'
// var siteRoleOption:SiteRole='Manager'// will not allow
console.log("siteRoleOption : ", siteRoleOption);

var RoleName:Record<SiteRole,string>={
    Admin:'Sangharsha',
    user:'Ranpise',
    guest:'peter'
}
console.log("RoleName : ", RoleName);