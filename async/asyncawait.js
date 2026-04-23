
//simulate fetching data with a promise
function fetchData() {
    return new Promise((resolve, reject) => {
        const success = true; // Simulating a successful data fetch

        setTimeout(() => {
            if(success) {
                resolve("Data fetched successfully!"); // Resolves the promise after 2 seconds
            } else {
                reject("Failed to fetch data."); // Rejects the promise if there was an error
            }
        }, 4000);
    });
}

//using async/await to handle asynchronous code
async function getData() {
    console.log("Fetching data...");
    const result = await fetchData(); // Waits for the fetchData function to complete before proceeding
    console.log("Data fetch complete.");
    console.log(result); // Logs the result of the fetchData function
}

getData();