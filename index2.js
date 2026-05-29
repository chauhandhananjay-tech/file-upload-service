const express = require("express"); // 💥 'express' sahi kiya
require("./config");
const products = require("./product"); // 💥 'product' sahi kiya (s hata diya)

const app = express();
app.use(express.json());

app.post("/create",async(req, resp) => {

    let data = new products(req.body);
    let result = await data.save();
  console.log(result);
  resp.send(result);
});

app.listen(5000);
