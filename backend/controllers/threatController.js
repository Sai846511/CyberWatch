const Threat = require("../models/Threat");

// GET all threats with optional filters
const getThreats = async (req, res) => {
  try {
    const { severity, type, status, limit = 50, page = 1 } = req.query;
    const filter = {};

    if (severity) filter.severity = severity;
    if (type) filter.type = type;
    if (status) filter.status = status;

    const threats = await Threat.find(filter)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Threat.countDocuments(filter);

    res.json({ threats, total, page: parseInt(page) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET single threat
const getThreatById = async (req, res) => {
  try {
    const threat = await Threat.findById(req.params.id);
    if (!threat) return res.status(404).json({ message: "Threat not found" });
    res.json(threat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PATCH update threat status
const updateThreatStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const threat = await Threat.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!threat) return res.status(404).json({ message: "Threat not found" });
    res.json(threat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE a threat
const deleteThreat = async (req, res) => {
  try {
    await Threat.findByIdAndDelete(req.params.id);
    res.json({ message: "Threat deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getThreats, getThreatById, updateThreatStatus, deleteThreat };
