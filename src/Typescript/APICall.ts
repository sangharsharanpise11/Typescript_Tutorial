/* 
API Call : 
*/

interface APIType{
    userId: string,
    id: number,
    title: string,
    completed: boolean
}

type APIType1 = {
    userId: string,
    id: number,
    title: string,
    completed: boolean
}

async function apiCallHandling():Promise<APIType>{
    const result = await fetch('https://jsonplaceholder.typicode.com/todos/4');
    const data = await result.json();
    // console.log(data);
    return data;
}

apiCallHandling().then((data:APIType)=>{
    console.log(data);
})



/*
Do NOT USE THIS (Object wrappers, heavier, avoid): Number, String , Boolean and Object
USE THIS (primitivs,lightweight and faster, recommended ): number,string,boolean, object
*/

var data1:string = "Sangharsha";//string
var data2 = "Ranpise"; //string
var data3:String = "Sangharsha Ranpise." //String interface - conversion speed will be slow
 