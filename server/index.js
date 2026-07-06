const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/api/test", (req, res) => {
  res.json({ msg: "API working" });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    database: "Connected",
    time: new Date(),
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});