const mongoose = require("mongoose");
require("dotenv").config();
const Threat = require("../models/Threat");

const threatTypes = ["DDoS","SQL Injection","XSS","Brute Force","Port Scan","Malware","Phishing","MITM"];
const severities = ["Low", "Medium", "High", "Critical"];
const protocols = ["TCP", "UDP", "HTTP", "HTTPS", "ICMP"];
const statuses = ["Active", "Blocked", "Investigating", "Resolved"];

const descriptions = {
  DDoS: "Distributed Denial of Service attack flooding the target with traffic.",
  "SQL Injection": "Malicious SQL code injected into input fields.",
  XSS: "Cross-site scripting attack injecting malicious scripts.",
  "Brute Force": "Automated attempt to guess credentials.",
  "Port Scan": "Systematic scan of ports to find vulnerable services.",
  Malware: "Malicious software attempting to infiltrate the system.",
  Phishing: "Fraudulent attempt to obtain sensitive information.",
  MITM: "Man-in-the-middle attack intercepting communications.",
};

const randomIP = () => `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  await Threat.deleteMany();
  console.log("Cleared existing threats");

  const threats = [];
  for (let i = 0; i < 100; i++) {
    const type = randomItem(threatTypes);
    threats.push({
      type,
      severity: randomItem(severities),
      sourceIP: randomIP(),
      targetIP: randomIP(),
      port: Math.floor(Math.random() * 65535) + 1,
      protocol: randomItem(protocols),
      description: descriptions[type],
      status: randomItem(statuses),
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
    });
  }

  await Threat.insertMany(threats);
  console.log("✅ Seeded 100 threat events");
  mongoose.disconnect();
};

seedDB().catch(console.error);
