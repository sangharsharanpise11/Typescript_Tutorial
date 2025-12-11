/*
   Decorators :  decorators are special kind of declaration that can be attached to classes, methods , properties or parameters to modify their behavior.
*/

function classLogger(constructor:Function){
  console.log("Cunstructor name: ", constructor.name);//
}
function getKeyDetails(target:any,key:any){
  console.log("Property name : ", key); //
}

@classLogger
class CustomMaths{
  @getKeyDetails
  private value1:number;
  value2:number;
  constructor(x:number,y:number){
    this.value1=x;
    this.value2=y;
  }
}

var cm1 = new CustomMaths(10,20);
// Property name :  value1 // it gives priority to property first
// Cunstructor name:  CustomMaths

