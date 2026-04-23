

console.log("Start");
console.log("Middle");
console.log("End");



//with async/await

console.log("Start");
setTimeout(() => {
    console.log("Middle");
}, 2000);
console.log("End");

