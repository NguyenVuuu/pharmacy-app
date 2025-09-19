const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Kết nối MongoDB local
mongoose.connect("mongodb://127.0.0.1:27017/mobile");

/*

id
"1"
name
"Amoxicillin"
price
"$199.99"
star
"4.9"
description
"Used to treat infections such as respiratory tract infections, ear inf…"
image
"../assets/anh04.png"
*/
const mediSchema = new mongoose.Schema({
  id: String,
  name: String,
  price: String,
  star: String,
  description: String,
  image: String,
});

const medicine = mongoose.model("medicine", mediSchema);

app.get("/", async (req, res) => {
  const list = await medicine.find();
  res.send(list);
});
// Read all
app.get("/medicine", async (req, res) => {
  const list = await medicine.find();
  res.send(list);
});

// Read by ma

app.get("/medicine/:id", async (req, res) => {
  const med = await medicine.findOne({ id: req.params.id });
  res.send(med);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
