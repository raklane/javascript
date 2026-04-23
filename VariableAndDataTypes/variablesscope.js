
function testScope() {
    var x = 1;
    if(true) {
        var x = "can be visible outside of the block";
        let y = "only visible inside the block";
        const z = "also only visible inside the block";
    }
    console.log(x); // Output: can be visible outside of the block
    // console.log(y); // This will throw an error because y is not defined outside the block
    // console.log(z); // This will also throw an error because z is not defined outside the block
}

testScope();