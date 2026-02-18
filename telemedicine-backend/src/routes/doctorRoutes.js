const router = require("express").Router();
const ctrl = require("../controllers/doctorController");

router.post("/add", ctrl.addDoctor);
router.post("/availability", ctrl.addAvailability);

module.exports = router;
