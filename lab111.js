var students = [
    { name: "Ayesha", marks: 85 },
    { name: "Rahul", marks: 90 },
    { name: "Neha", marks: 78 }
];
students.forEach(function (student) {
    console.log("Name: ".concat(student.name, ", Marks: ").concat(student.marks));
});
