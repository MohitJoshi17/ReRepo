const path = require("path");

console.log(path.sep); 

const filePath = path.join("/Folder","Sub-folder", "test1.txt");
console.log(filePath);

const base = path.basename(filePath);
console.log(base);

const absolute = path.resolve(__dirname, "Folder", "Sub-folder", "test1.txt");
console.log(absolute);