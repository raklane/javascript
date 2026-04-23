
let fruits = ["apple", "banana", "cherry"];
console.log(fruits); // Output: ["apple", "banana", "cherry"]

// Accessing elements
console.log(fruits[0]); // Output: apple
console.log(fruits[1]); // Output: banana
console.log(fruits[2]); // Output: cherry

// Modifying elements
fruits[1] = "blueberry";
console.log(fruits); // Output: ["apple", "blueberry", "cherry"]

// Adding new elements
fruits.push("date");
console.log(fruits); // Output: ["apple", "blueberry", "cherry", "date"]

// Removing the last element
fruits.pop();
console.log(fruits); // Output: ["apple", "blueberry", "cherry"]

// Length of the array
console.log(fruits.length); // Output: 3

// Iterating over the array
for(let i = 0; i < fruits.length; i++) {
    console.log(`Fruit at index ${i}: ${fruits[i]}`);
}

// Using forEach method
fruits.forEach((fruit, index) => {
    console.log(`Fruit at index ${index}: ${fruit}`);
});

//remove the first element
fruits.shift();
console.log(fruits); // Output: ["blueberry", "cherry"]

//add an element to the beginning of the array
fruits.unshift("avocado");
console.log(fruits); // Output: ["avocado", "blueberry", "cherry"]

// Finding the index of an element
console.log(fruits.indexOf("cherry")); // Output: 2

// Checking if an element exists
console.log(fruits.includes("banana")); // Output: false
console.log(fruits.includes("blueberry")); // Output: true

// Slicing the array
let citrus = fruits.slice(1, 3);
console.log(citrus); // Output: ["blueberry", "cherry"]

// Splicing the array (removing and adding elements)
fruits.splice(1, 1, "blackberry");
console.log(fruits); // Output: ["avocado", "blackberry", "cherry"]




let numbers = [1, 2, 3, 4, 5];
console.log(numbers); // Output: [1, 2, 3, 4, 5]

// Using map to create a new array with each number squared
let squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

// Using filter to create a new array with only even numbers
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]

// Using reduce to calculate the sum of all numbers
let sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // Output: 15

// Using find to get the first number greater than 3
let firstGreaterThanThree = numbers.find(num => num > 3);
console.log(firstGreaterThanThree); // Output: 4

// Using some to check if there are any numbers less than 0
let hasNegativeNumbers = numbers.some(num => num < 0);
console.log(hasNegativeNumbers); // Output: false

// Using every to check if all numbers are greater than 0
let allPositiveNumbers = numbers.every(num => num > 0);
console.log(allPositiveNumbers); // Output: true



let students = [
    { name: "Alice", age: 20 },
    { name: "Bob", age: 22 },
    { name: "Charlie", age: 19 }
];

console.log(students); // Output: [{ name: "Alice", age: 20 }, { name: "Bob", age: 22 }, { name: "Charlie", age: 19 }]

// Accessing properties of objects in the array
console.log(students[0].name); // Output: Alice
console.log(students[1].age); // Output: 22

// Adding a new student to the array
students.push({ name: "David", age: 21 });
console.log(students); // Output: [{ name: "Alice", age: 20 }, { name: "Bob", age: 22 }, { name: "Charlie", age: 19 }, { name: "David", age: 21 }]