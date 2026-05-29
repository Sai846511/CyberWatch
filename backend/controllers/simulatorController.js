const Threat = require("../models/Threat");

const threatTypes = [
  "DDoS",
  "SQL Injection",
  "XSS",
  "Brute Force",
  "Port Scan",
  "Malware",
  "Phishing",
  "MITM",
];

const severities = ["Low", "Medium", "High", "Critical"];
const protocols = ["TCP", "UDP", "HTTP", "HTTPS", "ICMP"];
const statuses = ["Active", "Blocked", "Investigating", "Resolved"];

const descriptions = {
  DDoS: "Distributed Denial of Service attack flooding the target with traffic.",
  "SQL Injection": "Malicious SQL code injected into input fields to manipulate the database.",
  XSS: "Cross-site scripting attack injecting malicious scripts into web pages.",
  "Brute Force": "Automated attempt to guess credentials by trying many combinations.",
  "Port Scan": "Systematic scan of ports to find open/vulnerable services.",
  Malware: "Malicious software detected attempting to infiltrate the system.",
  Phishing: "Fraudulent attempt to obtain sensitive information via deceptive means.",
  MITM: "Man-in-the-middle attack intercepting communications between two parties.",
};

const randomIP = () =>
  `${Math.floor(Math.random() * 255)}.${Math.floor(
    Math.random() * 255
  )}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

const randomPort = () => Math.floor(Math.random() * 65535) + 1;

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const simulateThreat = async () => {
  try {
    const type = randomItem(threatTypes);
    const threat = new Threat({
      type,
      severity: randomItem(severities),
      sourceIP: randomIP(),
      targetIP: randomIP(),
      port: randomPort(),
      protocol: randomItem(protocols),
      description: descriptions[type],
      status: randomItem(statuses),
      timestamp: new Date(),
    });

    await threat.save();
    return threat;
  } catch (err) {
    console.error("Simulation error:", err.message);
    return null;
  }
};

module.exports = { simulateThreat };
