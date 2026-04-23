
function greetUser(callback) {
    const name = "Alice";
    callback(name);
}

function displayGreeting(name) {
    console.log(`Hello, ${name}!`);
}

greetUser(displayGreeting); // Output: Hello, Alice!



// Using an anonymous function as a callback
greetUser(function(name) {
    console.log(`Welcome, ${name}!`);
}); // Output: Welcome, Alice!



// Using an arrow function as a callback
greetUser((name) => {
    console.log(`Hi there, ${name}!`);
}); // Output: Hi there, Alice!