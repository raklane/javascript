
const apiResponse = '{"users": [{"age":18,"name":"John Doe","email":"johndoe@gmail.com"},{"age":22,"name":"Jane Smith","email":"janesmith@gmail.com"}]}';

const data = JSON.parse(apiResponse);

data.users.forEach(user => {
    console.log(`${user.name} is ${user.age} years old and can be contacted at ${user.email}`);
});

const newUser = {
    name: "Alice Johnson",
    age: 25,
    email: "alicejohnson@gmail.com"
};

data.users.push(newUser);

console.log("Updated API Response:", JSON.stringify(data, null, 2));