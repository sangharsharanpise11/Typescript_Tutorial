"use strict";
/*
API Call :
*/
Object.defineProperty(exports, "__esModule", { value: true });
async function apiCallHandling() {
    const result = await fetch('https://jsonplaceholder.typicode.com/todos/4');
    const data = await result.json();
    // console.log(data);
    return data;
}
apiCallHandling().then((data) => {
    console.log(data);
});
/*
Do NOT USE THIS (Object wrappers, heavier, avoid): Number, String , Boolean and Object
USE THIS (primitivs,lightweight and faster, recommended ): number,string,boolean, object
*/
var data1 = "Sangharsha"; //string
var data2 = "Ranpise"; //string
var data3 = "Sangharsha Ranpise."; //String interface - conversion speed will be slow
//# sourceMappingURL=APICall.js.map