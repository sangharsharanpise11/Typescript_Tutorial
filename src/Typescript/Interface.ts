// Interface : 
// - interface is a way to define structure of object , function etc.
// - reusability with interface.

interface Info {
    name : string,
    age:number,
    collage: string
}
interface TeacherType extends Info {
    subject: string
}

var studentObj: Info={
   name: "sangharsha",
   age: 32,
   collage:"d. y. patil" 
}

var teacherObj: TeacherType={
   name: "sangharsha",
   age: 32,
   collage:"d. y. patil" ,
   subject: "math"
}