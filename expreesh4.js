const express = require('express');
const app = express();
const reqFilter = require('./middleware')
const route = express.Router();


//app.use(reqFilter);

route.use(reqFilter);
// Aapke routes...
app.get('/', (req, resp) => {
    resp.send("Welcome to Home Page");
});

route.get('/about',(req, resp) => {
    resp.send("Welcome to About Page");
});

route.get('/users', (req, resp) => {
    resp.send("Welcome to users Page"       );
});

route.get('/contact', (req, resp) => {
    resp.send("Welcome to Contact Page");
});

app.use('/',route)


app.listen(3000, () => {
    console.log("Server 3000 port par ruk gaya hai aur sun raha hai...");
});