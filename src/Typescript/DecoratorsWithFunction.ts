// function updatedSum(target:any,key:string,descriptor:PropertyDescriptor){
//     descriptor.value=function sum(x:number,y:number){
//         let output=x+y;
//         return `the output of ${x} and ${y} is : ${output}`;
//     }
// }

// class CustomMaths1{
//     @updatedSum
//     sum(x:number,y:number){
//         return x+y;
//     }
// }
// var cm2= new CustomMaths1();
// console.log(cm2.sum(10,20));

function updatedSum(value: any, context: any) {
  if (context.kind === "method") {
    return function (x: number, y: number) {
      return `the output of ${x} and ${y} is : ${x + y}`;
    };
  }
}

class CustomMaths1 {
  @updatedSum
  sum(x: number, y: number) {
    return x + y;
  }
}

console.log(new CustomMaths1().sum(10, 20));
