
let name = "Alice";
let greeting = "  Hello, " + name + "!"; // Using string concatenation
console.log(greeting); // Output: Hello, Alice!

let templateGreeting = `Hello, ${name}!`; // Using template literals
console.log(templateGreeting); // Output: Hello, Alice!

let multiLineString = `This is a multi-line string.
It can span multiple lines without needing special characters.`;
console.log(multiLineString);

console.log(greeting.toUpperCase()); // Output: HELLO, ALICE!
console.log(greeting.toLowerCase()); // Output: hello, alice!
console.log(greeting.trim()); // Output: Hello, Alice! (removes whitespace from both ends)

console.log(greeting.length); // Output: 13
console.log(greeting.includes("Alice")); // Output: true
console.log(greeting.startsWith("Hello")); // Output: true
console.log(greeting.endsWith("!")); // Output: true

let replacedGreeting = greeting.replace("Alice", "Bob");
console.log(replacedGreeting); // Output: Hello, Bob!

let splitGreeting = greeting.split(", ");
console.log(splitGreeting); // Output: [ 'Hello', 'Alice!' ]