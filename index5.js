const express = require("express");
const multer = require("multer");
const fs = require("fs"); 
const app = express();

// 2. Yeh code check karega, agar 'upload' folder nahi hai toh khud bana dega
const uploadDir = "./upload";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload");
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + "_" + Date.now() + ".png");
  },
});

const upload = multer({ storage: storage }).single("user_file");

app.post("/upload", upload, (req, resp) => {
  resp.send("file upload successfully");
});

app.listen(5000, () => {
  console.log("Server chal gaya port 5000 par!");
});
