const {readFileSync, writeFileSync} = require("fs");
const first = readFileSync("./Folder/first.txt", "utf8");
const second = readFileSync("./Folder/second.txt", "utf8");
console.log(first, second)
writeFileSync("./Folder/result.txt",
    `This is the result text file ${first} ${second}`,
    {flag:'a'}
)