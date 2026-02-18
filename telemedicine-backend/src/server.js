require("dotenv").config();
const express = require("express");
const app = express();
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
app.use("/doctor", doctorRoutes);
app.use("/booking", bookingRoutes);
app.use(logger);
app.use(errorHandler);

async function startServer() {
  try {
    await pool.connect();
    console.log("DB Connected Successfully");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  } catch (err) {
    console.error("DB Connection Failed:", err);
    process.exit(1);
  }
}

startServer();

app.get("/", (req, res) => {
  res.send("API Running");
});
