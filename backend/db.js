const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "pass",
  database: "clothing_db"
});

module.exports = pool;
