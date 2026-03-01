interface User {
  readonly id: number;
  name: string;
  age?: number; // optional
}
const user1: User = {
  id: 101,
  name: "Ayesha",
  age: 21
};
console.log("ID:", user1.id);
console.log("Name:", user1.name);
console.log("Age:", user1.age);
