interface Student {
  name: string;
  marks: number;
}

const students: Student[] = [
  { name: "Ayesha", marks: 85 },
  { name: "Rahul", marks: 90 },
  { name: "Neha", marks: 78 }
];

students.forEach((student) => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});
