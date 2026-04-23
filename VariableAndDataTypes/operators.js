
let a = 10;
let b = 3;

//arithmetic operators
console.log(a + b); // Output: 13 (Addition)
console.log(a - b); // Output: 7 (Subtraction)
console.log(a * b); // Output: 30 (Multiplication)
console.log(a / b); // Output: 3.3333333333333335 (Division)
console.log(a % b); // Output: 1 (Modulus)

a += 5; // Equivalent to a = a + 5
console.log(a); // Output: 15

b *= 2; // Equivalent to b = b * 2
console.log(b); // Output: 6

a++; // Increment a by 1
console.log(a); // Output: 16

b--; // Decrement b by 1
console.log(b); // Output: 5    


// comparison operators
console.log(a == b); // Output: false (Equality)
console.log(a != b); // Output: true (Inequality)
console.log(a === b); // Output: false (Strict equality)
console.log(a > b); // Output: true (Greater than)
console.log(a < b); // Output: false (Less than)
console.log(a >= b); // Output: true (Greater than or equal to)
console.log(a <= b); // Output: false (Less than or equal to)

// logical operators
let x = true;
let y = false;

console.log(x && y); // Output: false (Logical AND)
console.log(x || y); // Output: true (Logical OR)
console.log(!x); // Output: false (Logical NOT)
console.log(!y); // Output: true (Logical NOT)


let fiveNumber = 5;
let fiveString = "5";

console.log(fiveNumber == fiveString); // Output: true (Equality, type coercion occurs)
console.log(fiveNumber === fiveString); // Output: false (Strict equality, no type coercion)


//assignment operators
let c = 20;
c += 10; // Equivalent to c = c + 10
console.log(c); // Output: 30

c -= 5; // Equivalent to c = c - 5
console.log(c); // Output: 25

c *= 2; // Equivalent to c = c * 2
console.log(c); // Output: 50

c /= 5; // Equivalent to c = c / 5
console.log(c); // Output: 10

c %= 3; // Equivalent to c = c % 3
console.log(c); // Output: 1    


// operators precedence

let result = 10 + 5 * 2; // Multiplication has higher precedence than addition
console.log(result); // Output: 20

result = (10 + 5) * 2; // Parentheses change the order of evaluation
console.log(result); // Output: 30