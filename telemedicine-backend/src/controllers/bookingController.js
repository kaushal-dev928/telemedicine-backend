const pool = require("../config/db");

exports.bookSlot = async (req, res) => {
  const client = await pool.connect();

  try {
    const { user_id, doctor_id, slot_time } = req.body;

    await client.query("BEGIN");

    const available = await client.query(
      "SELECT * FROM availability WHERE doctor_id=$1 AND $2 BETWEEN start_time AND end_time FOR UPDATE",
      [doctor_id, slot_time],
    );

    if (available.rows.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json("Doctor not available");
    }

    const exists = await client.query(
      "SELECT * FROM bookings WHERE doctor_id=$1 AND slot_time=$2",
      [doctor_id, slot_time],
    );

    if (exists.rows.length > 0) {
      await client.query("ROLLBACK");
      return res.status(400).json("Slot already booked");
    }

    const booking = await client.query(
      "INSERT INTO bookings(user_id,doctor_id,slot_time) VALUES($1,$2,$3) RETURNING *",
      [user_id, doctor_id, slot_time],
    );

    await client.query("COMMIT");

    res.json(booking.rows[0]);
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(500).json(err.message);
  } finally {
    client.release();
  }
};
