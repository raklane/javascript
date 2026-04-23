
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("✅ Data ready");
        }, 3000);
    });
}

async function getData() {
    console.log("1. Start fetching...");
    
    const result = await fetchData(); // ⏸ pauses THIS function
    
    console.log("4. After await");
    console.log(result);
}

// Simulating other work
function doOtherWork() {
    console.log("2. Doing other work...");
}

// Run everything
getData();
doOtherWork();

console.log("3. End of script");