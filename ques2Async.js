const fs = require("fs");

console.log("Before file read")

fs.readFile('data.txt', 'utf-8', (err, data) => {
    if (err) {
        console.log(err)
        return;
    }
    console.log(data);
})

console.log("After File read ");