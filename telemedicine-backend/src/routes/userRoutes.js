const router = require("express").Router();
const auth = require("../middlewares/authMiddleware");

router.get("/profile", auth, (req, res) => {
  res.json({
    message: "Protected data accessed",
    user: req.user,
  });
});

module.exports = router;
