/*const express = require('express');
const path = require('path')

const app = express();
const publicpath = path.join(__dirname,'public')
consol.log(publicpath)


console.log(__dirname)
app.listen(3000)*/

const express = require('express');
const path = require('path');

const app = express();
const publicPath = path.join(__dirname, 'public'); // Folder ka path banaya

// 1. Express ko batayein ki 'public' folder ki files ko directly serve kare
//app.use(express.static(publicPath)); 

console.log("Aapka public path ye hai =>>>", publicPath);

app.listen(5000, () => {
    console.log("Server 3000 port par start ho gaya hai!");
});