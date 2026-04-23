
try{
    myCustomFunction();
}catch(error){
    console.error("An error occurred: " + error.message);
}finally{
    console.log("This will always execute, regardless of whether an error occurred or not.");
}


// catching error in method call

function checkEligibility(age) {
    if (age < 18) {
        throw new Error("You must be at least 18 years old to be eligible.");
    }
    console.log("You are eligible.");
}

try {
    checkEligibility(16);
} catch (error) {
    console.error("Eligibility check failed: " + error.message);
}