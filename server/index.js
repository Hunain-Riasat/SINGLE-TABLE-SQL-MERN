require("dotenv").config();
const express  = require("express");
const cors     = require("cors");
const { getPool } = require("./db");

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Routes
app.use("/api/students", require("./routes/students"));

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await getPool();
    res.json({ status: "ok", database: process.env.DB_NAME });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// Start server + warm up DB connection
app.listen(PORT, async () => {
  console.log(`\n🚀  StudentDB API running on http://localhost:${PORT}`);
  try {
    await getPool();
  } catch (err) {
    console.error("⚠️  DB connection failed:", err.message);
    console.error("   Check your .env credentials and make sure SQL Server is running.");
  }
});
