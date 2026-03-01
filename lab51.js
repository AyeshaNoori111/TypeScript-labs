function greetUser(name, title) {
    if (title === void 0) { title = "Mr./Ms."; }
    if (title) {
        return "Hello, ".concat(title, " ").concat(name, "!");
    }
    else {
        return "Hello, ".concat(name, "!");
    }
}
console.log(greetUser("Ayesha"));
console.log(greetUser("Ayesha", "Dr."));
