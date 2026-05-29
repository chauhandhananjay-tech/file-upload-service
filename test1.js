//file creat with coreeent directery
/*const fs = require('fs');
const path = require('path');


const dirPath = path.join(__dirname, 'files');

//for (let i = 0; i < 5; i++) {
//.writeFileSync(`${dirPath}/test${i}.txt`, "a simple text file");

// 3. Hello wali files ke liye (Dollar sign aur curly brackets sahi karein)
//fs.writeFileSync(`${dirPath}/hello${i}.txt`, "a simple text file");
//}

fs.readdir(dirPath(err,File)=>{
    File.forEach(item) => {
        console.log("file name is =>", File)
    })
})

console.log("Saari files 'files' folder mein ban gayi hain!");*/


//read file 

const fs = require('fs');
const path = require('path');

const dirPath = path.join(__dirname, 'files');

// fs.readdir ke parameters mein brackets aur comma lagana zaroori hai
fs.readdir(dirPath, (err, files) => {
    if (err) {
        console.error("Folder read nahi ho paya:", err);
        return;
    }

    // 'files' ek array hai, isliye hum forEach use kar sakte hain
    files.forEach((item) => {
        console.log("file name is =>", item);
    });
});