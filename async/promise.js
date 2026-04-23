
const fetchData = new Promise((resolve, reject) => {

    const success = false; // Simulating a failed data fetch

    if(success) {
        resolve("Data fetched successfully!");
    } else {
        reject("Failed to fetch data.");
    }
});

fetchData
    .then((message) => {
        console.log(message); // Output: Data fetched successfully! - Handles the resolved case
    })
    .catch((error) => {
        console.error(error); // Output: Failed to fetch data. - Handles the rejected case
    });