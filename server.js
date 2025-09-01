import express from "express";
import cors from "cors";

import student from "./student.js";
import cellphone from "./cellphone.js";
import shoesbrand from "./shoesbrand.js";
import users from "./user.js"; // must export an array from user.js

const app = express();
app.use(cors());
app.use(express.json());

// Health / demo
app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from backend!" });
});

// Data lists
app.get("/api/student", (req, res) => {
  res.json(student);
});

app.get("/api/cellphone", (req, res) => {
  res.json(cellphone);
});

app.get("/api/shoesbrand", (req, res) => {
  res.json(shoesbrand);
});

// Users
app.get("/api/user", (req, res) => {
  res.json(users); // FIXED: return the users array
});

app.post("/api/user", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  // lightweight email check
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return res.status(400).json({ error: "Invalid email format." });
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
  };

  users.push(newUser);
  return res.status(201).json({
    message: "User successfully created!",
    user: newUser,
  });
});

// (Removed the broken /api/Adduser route)

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});