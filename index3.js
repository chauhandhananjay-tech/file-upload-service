const express = require("express");
require("./config");
const products = require("./product");

const app = express();

// 1. Corrected middleware with ()
app.use(express.json());

app.post("/create", async (req, resp) => {
  let data = new products(req.body);
  let result = await data.save();
  resp.send(result);
});

// 2. Added async/await here
app.get("/list", async (req, resp) => {
  let data = await products.find();
  resp.send(data);
});

app.delete("/delete/:_id", async (req, resp) => {
  console.log(req.params);
  let data = await products.deleteOne(req.params);
  resp.send(data);
});

app.put("/upd/:_id", async (req, resp) => {
  console.log(req.params);
  let data = await products.updateOne(
    //condition
    req.params,

    {
      //$set update data
      $set: req.body,
    },
  );
  resp.send(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
