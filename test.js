/*const fs = require('fs');
const path = require('path')
const input = process.argv;
const dirPath = path.join(__dirname)

console.warn(dirPath)
const foldername = 'files'

if (input[2] == 'add') {
    const filePath = `${foldername},/${input[3]}`;
    fs.writeFileSync(filePath, input[4]);
    console.log(`file '${input[3]}' successfully '${foldername}'  'folder created!🤬'`)
}
else if (input[2] == 'remove') {
    const filePath = `${foldername},/${input[3]}`;
    fs.unlinkSync(filePath)
    console.log(`file '${input[3]}'folder deleted `)
}
else {
    console.log("invalid input")
}*/

//all file delete at a one time
const fs = require('fs');
const path = require('path');

const dirPath = path.join(__dirname, 'files');

fs.readdir(dirPath, (err, files) => {
    if (err) {
        console.error("Folder nahi mila!");
        return;
    }

    files.forEach((item) => {
        // Sirf wahi files delete karein jo 'hello' ya 'test' se shuru hoti hain
        if (item.includes('hello') || item.includes('test')) {
            fs.unlinkSync(path.join(dirPath, item));
            console.log(`${item} delete ho gayi.`);
        }
    });
});
