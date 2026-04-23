
const user = {
    name: 'John',
    age: 30,
    isAdmin: false,
    courses: ['html', 'css', 'js'],
    wife: null
};

const json = JSON.stringify(user);

console.log(json); // Output: {"name":"John","age":30,"isAdmin":false,"courses":["html","css","js"],"wife":null}
console.log(user);

// JSON.stringify can also take additional arguments for formatting
const prettyJson = JSON.stringify(user, null, 2);
// The second argument is a replacer function (or array) that can be used to filter or modify the properties included in the JSON string. In this case, we pass null to include all properties.
// The third argument is the number of spaces to use for indentation in the output JSON string. In this case, we use 2 spaces for better readability.
console.log(prettyJson);
/*
Output:
{
  "name": "John",
  "age": 30,
  "isAdmin": false,
  "courses": [
    "html",
    "css",
    "js"
  ],
  "wife": null
}
*/