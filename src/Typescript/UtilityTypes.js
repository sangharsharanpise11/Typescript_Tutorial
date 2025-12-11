"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Partial : all properties are optional 
var CollegeData1 = {
    name: 'iit delhi',
    location: 'delhi',
    // students:1000
};
//Partial with function : all properties are optional but it will accept only CollegeType properties. 
function getCollegeData(data) {
    return data;
}
getCollegeData({ name: 'iit bombay', location: 'bombay' });
// 2. Required : all properties are required even if you have any optional property in interface
function getCollegeData2(data) {
    return data;
}
getCollegeData2({ name: 'iit bombay', location: 'bombay', students: 30, branch: 3 });
// 3. ReadOnly : to freeze properties so nobody can change that.
var CollegeData4 = {
    name: 'iit delhi',
    location: 'delhi',
    students: 400,
    branch: 5
};
// CollegeData4.name="iit gurgaon";//
console.log("Readonly : ", CollegeData4);
// 4. Pick : if you want to pick / use only limited properties
var CollegeData5 = {
    name: 'iit delhi',
    location: 'delhi',
};
CollegeData5.name = "iit gurgaon";
console.log("Pick : ", CollegeData5);
// 5. Omit : we can omit/ ignore/ remove property with this
var CollegeData6 = {
    name: 'iit delhi',
    location: 'delhi',
    // students:1000 // give error for this
};
console.log("Omit : ", CollegeData6);
var APICall = 'success';
APICall = "loading";
// APICall="pending";// will not allow
// 7. Extract : we can extract properties from type
var APICall2;
APICall2 = 'error';
APICall2 = 'success';
var randomData = 20;
var randomData = "hello";
var siteRoleOption = 'Admin';
// var siteRoleOption:SiteRole='Manager'// will not allow
console.log("siteRoleOption : ", siteRoleOption);
var RoleName = {
    Admin: 'Sangharsha',
    user: 'Ranpise',
    guest: 'peter'
};
console.log("RoleName : ", RoleName);
//# sourceMappingURL=UtilityTypes.js.map