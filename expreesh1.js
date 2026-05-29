/*const express = require('express');
const app = express();

app.get('', (req,resp) => {
    resp.send('welcome,this is your home page');
});

app.get('/about', (req, resp) => {
    resp.send('welcome,this is  about us page');
});

app.listen(800)*/

//render HTML and json

const express = require('express'); // 'express' small letters mein
const app = express();

// Home Page Route
app.get('', (req, resp) => {
    resp.send(`
        <h1>Welcome to home page</h1>
        <a href='/about'>Go To About Page</a>
        `);
});

// About Us Page Route
app.get('/about', (req, resp) => {
    resp.send(`
        <input type="text" placeholder="UserName" value="${req.query.name}">
        <button>click me</button>
        <br>
        <a href="/">Go Back to Home</a>
    `);
});

app.get('/Help', (req, resp) => {
    resp.send([
        {
            name: 'Dhananjay Chauhan',
            email: 'cdchauhan@123'
        },
        {
            name: 'same Chauhan',
            email: 'smchauhan@123'
        },
        {
            name: 'cameran green',
            email: 'camerangreen@123'
        },
        {
            name: 'Virat kohali',
            email: 'vaKohali@123'
        }
    ]);
});

// Port ko 3000 kar diya hai aur ek log message add kiya hai
app.listen(3000, () => {
    console.log("Server starting on port number 3000 !");
});