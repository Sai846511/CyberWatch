const express = require("express");
const router = express.Router();
const {
  getThreats,
  getThreatById,
  updateThreatStatus,
  deleteThreat,
} = require("../controllers/threatController");

router.get("/", getThreats);
router.get("/:id", getThreatById);
router.patch("/:id/status", updateThreatStatus);
router.delete("/:id", deleteThreat);

module.exports = router;
