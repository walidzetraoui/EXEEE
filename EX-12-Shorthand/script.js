const name = "Sara";

const user = {
    name,

    greet() {
        return `Bonjour ${this.name}`;
    }
};

console.log(user.greet());
