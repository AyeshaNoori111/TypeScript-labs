function greetUser(name: string, title?: string): string {
  if (title) {
    return `Hello, ${title} ${name}!`;
  } else {
    return `Hello, ${name}!`;
  }
}
console.log(greetUser("Ayesha"));
console.log(greetUser("Ayesha", "Dr."));
