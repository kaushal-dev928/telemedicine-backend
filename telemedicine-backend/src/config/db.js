const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "1447",
  host: "localhost",
  port: 5432,
  database: "telemedicine",
});

module.exports = pool;
