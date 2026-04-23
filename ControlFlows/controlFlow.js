
let age = 18;

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the work week.");
        break;
    case "Friday":
        console.log("End of the work week.");
        break;
    case "Saturday":
    case "Sunday":
        console.log("It's the weekend!");
        break;
    default:
        console.log("It's a regular day.");
}

for (let i = 0; i < 5; i++) {
    console.log(i);
}

//ternary operator
let isMember = true;
let discount = isMember ? 0.1 : 0; // If isMember is true, discount is 0.1, otherwise it's 0
console.log(`Your discount is: ${discount * 100}%`);

