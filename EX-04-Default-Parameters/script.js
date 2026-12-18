const greet = (name = "Invité") => {
    return `Bonjour ${name}`;
};

console.log(greet());
console.log(greet("Sara"));
