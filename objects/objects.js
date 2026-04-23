
let person = {
    name: "Alice",
    age: 30,
    isStudent: false,
    hobbies: ["reading", "traveling", "coding"],
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "USA"
    },
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }   
}

console.log(person.name); // Output: Alice
console.log(person["name"]); // Output: Alice
console.log(person.age); // Output: 30
console.log(person.isStudent); // Output: false
console.log(person.hobbies); // Output: [ 'reading', 'traveling', 'coding' ]
console.log(person.address); // Output: { street: '123 Main St', city: 'Anytown', country: 'USA' }

person.greet(); // Output: Hello, my name is Alice and I am 30 years old.

// Adding a new property to the person object
person.email = "demo@gmail.com"

// Modifying an existing property
person.age = 31;
console.log(person.age); // Output: 31

// Deleting a property
delete person.isStudent;
console.log(person.isStudent); // Output: undefined

// Iterating over the properties of the person object
for (let key in person) {
    if (person.hasOwnProperty(key)) {
        console.log(`${key}: ${person[key]}`);
    }
}