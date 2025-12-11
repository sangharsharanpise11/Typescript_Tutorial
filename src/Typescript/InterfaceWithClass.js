"use strict";
//
Object.defineProperty(exports, "__esModule", { value: true });
class CollageData {
    name;
    constructor(cname) {
        this.name = cname;
    }
    displayTeacherName() {
        console.log('sangharsha', 'ravi');
    }
    getStudentList() {
        return ['sangharsha', 'raviraj', 'priya'];
    }
}
var collage = new CollageData(' d.y. patil');
collage.displayTeacherName();
console.log(collage.getStudentList());
//# sourceMappingURL=InterfaceWithClass.js.map