const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/mynewdb")
  .then(() => console.log("Connected to DB"))
  .catch(err => console.log("DB Error:", err));

// ✅ Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  id: Number
});

// ✅ Model
const User = mongoose.model("NEWCOL", userSchema);

// ------------------------------------------------------
// ⭐ POST ROUTE (Create user)
// ------------------------------------------------------
app.post("/post", async (req, res) => {
  console.log("Inside POST route");
  console.log("BODY:", req.body);

  try {
    const data = await User.create(req.body);
    res.send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ------------------------------------------------------
// ⭐ GET ROUTE (Get all users)
// ------------------------------------------------------
app.get("/get", async (req, res) => {
  console.log("Inside GET all route");

  try {
    const data = await User.find();
    res.send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ------------------------------------------------------
// ⭐ GET BY ID (Single user)
// ------------------------------------------------------
app.get("/get/:id", async (req, res) => {
  console.log("Inside GET by ID route");

  try {
    const data = await User.findById(req.params.id);
    if (!data) return res.status(404).send({ message: "User not found" });
    res.send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ------------------------------------------------------
// ⭐ UPDATE ROUTE
// ------------------------------------------------------
app.put("/update/:id", async (req, res) => {
  console.log("Inside UPDATE route");

  try {
    const data = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!data) return res.status(404).send({ message: "User not found" });
    res.send(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// ------------------------------------------------------
// ⭐ DELETE ROUTE
// ------------------------------------------------------
app.delete("/delete/:id", async (req, res) => {
  console.log("Inside DELETE route");

  try {
    const data = await User.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).send({ message: "User not found" });
    res.send({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).send(err);
  }
});

// ------------------------------------------------------
// ⭐ START SERVER
// ------------------------------------------------------
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
