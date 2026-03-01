var Student = /** @class */ (function () {
    function Student(name, rollNo) {
        this.name = name;
        this.rollNo = rollNo;
    }
    Student.prototype.getRollNo = function () {
        return this.rollNo;
    };
    return Student;
}());
var student2 = new Student("Ayesha", 101);
console.log(student2.getRollNo()); 
