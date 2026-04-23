
function greet(){
    console.log('Hello from function!');
}

greet(); // Output: Hello from function!
greet(); // Output: Hello from function!

function add(a, b) {
    return a + b;
}

let sum = add(5, 3);
console.log(`The sum of 5 and 3 is: ${sum}`); // Output: The sum of 5 and 3 is: 8


// function with no name
const result = function(a, b) {
    return a * b;
};

console.log(`The product of 4 and 6 is: ${result(4, 6)}`); // Output: The product of 4 and 6 is: 24


//function with no name and arrow function syntax
const arrowFunction = (x, y) => x - y;

console.log(`The difference between 10 and 4 is: ${arrowFunction(10, 4)}`); // Output: The difference between 10 and 4 is: 6