const numbers = [1, 2, 3, 4];

const doubled = numbers.map((n) => {
    return n * 2;
});

const even = numbers.filter((n) => {
    return n % 2 === 0;
});

console.log(doubled, even);
