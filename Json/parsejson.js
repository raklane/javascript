
const jsonData = '{"name": "John", "age": 30, "city": "New York"}';

// Parse the JSON string into a JavaScript object
const obj = JSON.parse(jsonData);

console.log(obj.name); // Output: John
console.log(obj.age);  // Output: 30
console.log(obj.city); // Output: New York

// Accessing properties using bracket notation
console.log(obj["name"]); // Output: John
console.log(obj["age"]);  // Output: 30
console.log(obj["city"]); // Output: New York

// Modifying the object
obj.age = 31;
console.log(obj.age); // Output: 31

// Adding a new property
obj.country = "USA";
console.log(obj.country); // Output: USA

// Deleting a property
delete obj.city;
console.log(obj.city); // Output: undefined