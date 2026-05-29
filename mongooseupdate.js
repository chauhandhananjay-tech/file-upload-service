const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/my_collections");

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  brand: String,
  category: String,
});


const productsModel = mongoose.model("products", ProductSchema);


const updatePriceOnly = async () => {
  let result = await productsModel.updateOne(
    { name: "realme 70x pro" }, 
    { $set: { price: 20000 } }   
  );

  console.log("Update ka result:", result);
};

const deleteDB = async () => {
  const productsModel = mongoose.model("products")
  let data = await productsModel.deleteOne({
    name: "realme 70x pro",
    price: 20000
  });
  console.log(data);
}
deleteDB();
updatePriceOnly();