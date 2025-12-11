//

interface CollageInterface{
   name : string,
   displayTeacherName() : void,
   getStudentList(): string[]
}

class CollageData implements CollageInterface{
    name : string;
    constructor(cname: string){
        this.name = cname;
    }

    displayTeacherName(): void{
        console.log('sangharsha', 'ravi');
    }
    getStudentList(): string[]{
        return ['sangharsha', 'raviraj', 'priya'];
    }
}

var collage = new CollageData(' d.y. patil');
collage.displayTeacherName();
console.log(collage.getStudentList());