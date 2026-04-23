import express from "express";
import cors from "cors";
import pool from "./db.js";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

// Needed in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ------------------------------
// HEALTH CHECK
// ------------------------------
app.get("/api/health", (req, res) => {
  res.json({ message: "API is running successfully 🚀" });
});

// ------------------------------
// USERS ROUTES (already existed)
// ------------------------------
app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email FROM users ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Database query failed:", error);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await pool.query(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email",
      [name, email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert failed:", error);
    res.status(500).json({ error: "Insert failed" });
  }
});

// ------------------------------
// NEW: FORM ENTRIES ROUTES
// ------------------------------

// POST — Save form submission
app.post("/api/form-entries", async (req, res) => {
  try {
    const { name, email, date } = req.body;

    if (!name || !email || !date) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Convert to YYYY-MM-DD (PostgreSQL-friendly)
    const isoDate = new Date(date).toISOString().split("T")[0];

    const result = await pool.query(
      `INSERT INTO form_entries (name, email, date)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, date, created_at`,
      [name, email, isoDate]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert failed:", error);
    res.status(500).json({ error: "Insert failed" });
  }
});

// GET — List all saved entries (for 2 points)
app.get("/api/form-entries", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM form_entries ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Query failed:", error);
    res.status(500).json({ error: "Query failed" });
  }
});

// ------------------------------
// START SERVER
// ------------------------------
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
