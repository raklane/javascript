
for(let i = 0; i < 5; i++) {
    console.log(`For loop iteration: ${i}`);
}

let j = 0;
while(j < 5) {
    console.log(`While loop iteration: ${j}`);
    j++;
}

let k = 0;
do {
    console.log(`Do-while loop iteration: ${k}`);
    k++;
} while(k < 5); 

for(let i = 0; i < 5; i++) {
    if(i === 2) {
        continue; // Skip the rest of the loop when i is 2
    }
    console.log(`For loop with continue: ${i}`);
}

for(let i = 0; i < 5; i++) {
    if(i === 3) {
        break; // Exit the loop when i is 3
    }
    console.log(`For loop with break: ${i}`);
}