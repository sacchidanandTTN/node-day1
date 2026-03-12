const fs = require("fs");

console.log("Before file read")
const data = fs.readFileSync('data.txt','utf-8');

console.log(data);

console.log("After File read ");