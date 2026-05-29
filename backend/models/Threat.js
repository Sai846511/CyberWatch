const mongoose = require("mongoose");

const threatSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "DDoS",
        "SQL Injection",
        "XSS",
        "Brute Force",
        "Port Scan",
        "Malware",
        "Phishing",
        "MITM",
      ],
    },
    severity: {
      type: String,
      required: true,
      enum: ["Low", "Medium", "High", "Critical"],
    },
    sourceIP: {
      type: String,
      required: true,
    },
    targetIP: {
      type: String,
      required: true,
    },
    port: {
      type: Number,
    },
    protocol: {
      type: String,
      enum: ["TCP", "UDP", "HTTP", "HTTPS", "ICMP"],
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Active", "Blocked", "Investigating", "Resolved"],
      default: "Active",
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Threat", threatSchema);
