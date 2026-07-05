const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "DevOps Assignment API",
    status: "Running"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "Healthy",
    uptime: process.uptime()
  });
});

app.get("/users", (req, res) => {
  res.json([
    {
      id: 1,
      name: "John"
    },
    {
      id: 2,
      name: "Alice"
    }
  ]);
});

app.post("/users", (req, res) => {
  res.status(201).json({
    message: "User created",
    data: req.body
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});