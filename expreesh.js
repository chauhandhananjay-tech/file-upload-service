/*const express = require('express');
const app = express();

app.get('', (req,resp) => {
    resp.send('welcome,this is your home page');
});

app.get('/about', (req, resp) => {
    resp.send('welcome,this is  about us page');
});

app.listen(800)*/

const express = require('express'); // 'express' small letters mein
const app = express();

// Home Page Route
app.get('', (req, resp) => {
    console.log("data sent by server=>>>", req.query.name)
    resp.send("welcome  "+ req.query.name);
});

// About Us Page Route
app.get('/about', (req, resp) => {
    resp.send('welcome to our about us page');
});

app.get('/Help', (req, resp) => {
    resp.send('welcome to our  help page');
});

// Port ko 3000 kar diya hai aur ek log message add kiya hai
app.listen(3000, () => {
    console.log("Server starting on port number 3000 !");
});