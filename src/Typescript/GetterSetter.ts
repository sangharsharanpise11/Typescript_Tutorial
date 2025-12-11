// Getter and Setter : 
// you can update class properties while setting or getting properties.

class EmpInfo{
    name : string = "Sangharsha";
    email : string = "sang@gmail.com";

    get nameFun():string{
        return "MS. "+ this.name;
    }

    set emailFun(val:string){
         this.email = "emp_"+ val;
    }
}

var emp1 = new EmpInfo();
console.log(emp1.name);
console.log(emp1.nameFun);

emp1.emailFun = "sangharsha@gmail.com";
console.log(emp1.email);

