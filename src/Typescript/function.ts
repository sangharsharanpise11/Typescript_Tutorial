// Return Type In Function
function  fruits(){
    return "apple";
}

function  simple(){
  // return type will be void here bcoz we are not returning anything
}

function  complex() : number | string | boolean{
    let data =10;
    let type ="age";

    if(type == 'age'){
        return data;
    }else{
        return "sangharsha"
    }
}

function  anything() : any{
    return "apple";
}