class Student {
    constructor(name) {
        this.name = name;
    }

    greet() {
        return `Bonjour ${this.name}`;
    }
}

const student = new Student("Sara");

console.log(student.greet());
