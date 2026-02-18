module.exports = (req, res, next) => {
  const { user_id, doctor_id, slot_time } = req.body;

  if (!user_id || !doctor_id || !slot_time) {
    return res.status(400).json("All fields required");
  }

  if (typeof user_id !== "number" || typeof doctor_id !== "number") {
    return res.status(400).json("IDs must be numbers");
  }

  if (isNaN(Date.parse(slot_time))) {
    return res.status(400).json("Invalid date format");
  }

  next();
};
