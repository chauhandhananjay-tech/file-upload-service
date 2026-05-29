const mongoose = require("mongoose");

const main = async () => {
  await mongoose.connect("mongodb://localhost:27017/my_collections");
  const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    brand: String,
    category: String,
  });

  const productsModel = mongoose.model("products", ProductSchema);
  let data = new productsModel({
    name: "apple",
    price: 100000,
    brand: "apple",
    category: "mobile",
  });
  let result = await data.save();
  console.log(result);
};
main();
