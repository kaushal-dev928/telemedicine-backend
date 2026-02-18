const router = require("express").Router();
const ctrl = require("../controllers/bookingController");
const validate = require("../middlewares/validateBooking");

router.post("/", validate, ctrl.bookSlot);

module.exports = router;
