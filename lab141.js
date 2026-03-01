var Student = /** @class */ (function () {
    function Student(name, age, rollNo, id) {
        this.name = name;
        this.age = age;
        this.rollNo = rollNo;
        this.id = id;
    }
    Student.prototype.showRollNo = function () {
        console.log("Roll No:", this.rollNo);
    };
    return Student;
}());
// Object creation
var student = new Student("Ayesha", 21, 101, 5001);
// Accessing properties
console.log(student.name);
console.log(student.age);
console.log(student.id);
student.showRollNo();
