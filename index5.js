const express = require('express');
const multer = require('multer');
const app = express();

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "upload")
    },
    filename: function (req, file, cb) {
      cb(null, file.fieldname + "_" + Date.UTC() + "jpg")
    }
  })
}).single()
app.post("/upload", (req, resp) => {
  resp.send("file uploaded")
});

app.listen(5000);