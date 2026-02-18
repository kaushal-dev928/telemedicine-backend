const pool = require("../config/db");

exports.addAvailability = async (req, res) => {
  try {
    const { doctor_id, start_time, end_time } = req.body;

    const slot = await pool.query(
      "INSERT INTO availability(doctor_id,start_time,end_time) VALUES($1,$2,$3) RETURNING *",
      [doctor_id, start_time, end_time],
    );

    res.json(slot.rows[0]);
  } catch (err) {
    next(err);
  }
};

exports.addDoctor = async (req, res) => {
  try {
    const { name, specialization } = req.body;

    const doctor = await pool.query(
      "INSERT INTO doctors(name,specialization) VALUES($1,$2) RETURNING *",
      [name, specialization],
    );

    res.json(doctor.rows[0]);
  } catch (err) {
    next(err);
  }
};
