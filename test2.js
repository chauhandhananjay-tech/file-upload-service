const fs = require('fs');
const path = require('path');

const dirPath = path.join(__dirname, 'crud');
const filePath = `${dirPath}/apple.txt`;

// Sahi syntax: variables ke liye ${ } aur end mein ) zaroori hai
//fs.writeFileSync(`${dirPath}/apple.txt`, 'this is a simple text file');

//fs.readFile(filePath,'utf8',(err, item) => {
//   console.log(item)
//})

//fs.appendFile(filePath, 'and  file name is apple.txt', (err) => {
//if(!err) console.log("file is updated")
//})

///console.log("File successfully ban gayi!");

//fs.rename(filePath, `$(dirPath)/fruit.txt`, (err) => {
// if(!err) console.log("file name  is updated")
//})

//fs.rename(filePath, `${dirPath}/fruit.txt`, (err) => {
    //if (err) {
     //   console.log("Kuch galti hui:", err);
   // } else {
     //   console.log("File name is updated successfully!");
   // }
//});

fs.unlinkSync(`${dirPath}/fruit.txt`)