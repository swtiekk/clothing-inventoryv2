const express = require("express");
const router = express.Router();
const pool = require("../db");

// Simple login
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE username=$1 AND password=$2",
      [username, password]
    );
    
    if (result.rows.length > 0) {
      const user = result.rows[0];
      // Get role from database - it exists in your table
      const role = user.role; // This will be 'admin' or 'staff'
      
      // Redirect to dashboard with actual role from database
      res.redirect(`/dashboard.html?role=${role}`);
    } else {
      // Invalid credentials
      res.send("Invalid username or password");
    }
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;