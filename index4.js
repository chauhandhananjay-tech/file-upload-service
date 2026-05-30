const express = require("express");
require("./config");
const products = require("./product");

const app = express();

app.use(express.json());

app.get("/search/:key", async (req, resp) => {
  console.log(req.params.key);
  let data = await products.find({
    $or: [
      { name: { $regex: req.params.key } },
      { brand: { $regex: req.params.key } },
      { category: { $regex: req.params.key } },
    ],
  });
  resp.send(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
