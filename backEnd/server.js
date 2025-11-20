const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Mock database (in-memory)
let users = [
  { id: 1, name: "Alice", age: 22, course: "Computer Science" },
  { id: 2, name: "Bob", age: 24, course: "Mathematics" },
];

// Get all users
app.get("/api/user", (req, res) => {
  res.json(users);
});

// Add a new user
app.post("/api/user", (req, res) => {
  const { name, age, course } = req.body;
  if (!name || !age || !course) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const newUser = { id: users.length + 1, name, age, course };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
