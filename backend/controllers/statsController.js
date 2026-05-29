const Threat = require("../models/Threat");

// GET summary stats
const getStats = async (req, res) => {
  try {
    const total = await Threat.countDocuments();

    const bySeverity = await Threat.aggregate([
      { $group: { _id: "$severity", count: { $sum: 1 } } },
    ]);

    const byType = await Threat.aggregate([
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ]);

    const byStatus = await Threat.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // Threats per hour (last 24 hours)
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const heatmap = await Threat.aggregate([
      { $match: { timestamp: { $gte: last24h } } },
      {
        $group: {
          _id: { $hour: "$timestamp" },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({ total, bySeverity, byType, byStatus, heatmap });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getStats };
