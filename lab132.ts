class Student {
  public name: string;
  private rollNo: number;

  constructor(name: string, rollNo: number) {
    this.name = name;
    this.rollNo = rollNo;
  }

  getRollNo(): number {
    return this.rollNo;
  }
}

const student2 = new Student("Ayesha", 101);
console.log(student2.getRollNo()); 
