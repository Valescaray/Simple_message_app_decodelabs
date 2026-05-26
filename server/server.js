const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("Loaded DB config:", {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: typeof process.env.DB_PASSWORD,
});

// PostgreSQL connection
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 5432,
  ssl: {
    rejectUnauthorized: false, // 👈 Required for RDS
  },
});

// Create tables if not exist
(async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255),
      username VARCHAR(100)
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id),
      message TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
})();

// 1️⃣ Create User
app.post("/api/users", async (req, res) => {
  const { email, username } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (email, username) VALUES ($1, $2) RETURNING *",
      [email, username]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving user");
  }
});

// 2️⃣ Save Message
app.post("/api/messages", async (req, res) => {
  const { userId, message } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO messages (user_id, message) VALUES ($1, $2) RETURNING *",
      [userId, message]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving message");
  }
});

// 3️⃣ Retrieve data for a specific username
app.get("/api/data/:username", async (req, res) => {
  const { username } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT u.email, u.username, m.message, m.created_at
      FROM users u
      LEFT JOIN messages m ON m.user_id = u.id
      WHERE u.username = $1
      ORDER BY m.created_at DESC;
      `,
      [username]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found or no messages" });
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching data");
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

// 3️⃣ Retrieve all data
// app.get("/api/data", async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT u.email, u.username, m.message, m.created_at
//       FROM users u
//       LEFT JOIN messages m ON m.user_id = u.id
//       ORDER BY m.created_at DESC;
//     `);
//     res.json(result.rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Error fetching data");
//   }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));

// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () =>
//   console.log(`Server running on http://localhost:${PORT}`)
// );

// const express = require("express");
// const cors = require("cors");
// const { Pool } = require("pg");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // PostgreSQL connection
// const pool = new Pool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   port: process.env.DB_PORT,
// });

// // Example endpoint to get users
// app.get("/api/users", async (req, res) => {
//   try {
//     const result = await pool.query("SELECT * FROM users");
//     res.json(result.rows);
//   } catch (err) {
//     console.error("Error fetching users:", err);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });

// // Example existing message endpoint
// app.post("/api/message", (req, res) => {
//   const { text } = req.body;
//   res.json({ reply: `Server received: "${text}" ✅` });
// });

// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () =>
//   console.log(`Server running on http://localhost:${PORT}`)
// );

// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Server is running 🚀");
// });

// app.post("/api/message", (req, res) => {
//   const { text } = req.body;
//   res.json({ reply: `Server received: "${text}" ✅` });
// });

// const PORT = process.env.PORT || 8080;
// app.listen(PORT, () =>
//   console.log(`Server running on http://localhost:${PORT}`)
// );
