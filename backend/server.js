import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Rammurat@12345",
  database: process.env.DB_NAME || "volatus_aerospace",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Routes
app.get("/api/newsletter/subscribers", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM newsletter_subscribers");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/newsletter/subscribe", async (req, res) => {
  try {
    const { email, agreeToContact } = req.body;

    const [result] = await pool.execute(
      "INSERT INTO newsletter_subscribers (email, agree_to_contact) VALUES (?, ?)",
      [email, agreeToContact]
    );

    res.json({ message: "Subscription successful", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/divisions", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM business_divisions");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/contact", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM contact_info");
    res.json(rows[0] || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
