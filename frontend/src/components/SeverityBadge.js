import React from "react";

const colors = {
  Critical: { bg: "#7f1d1d", text: "#fca5a5", border: "#ef4444" },
  High: { bg: "#78350f", text: "#fcd34d", border: "#f59e0b" },
  Medium: { bg: "#1e3a5f", text: "#93c5fd", border: "#3b82f6" },
  Low: { bg: "#14532d", text: "#86efac", border: "#22c55e" },
};

const SeverityBadge = ({ severity }) => {
  const c = colors[severity] || colors.Low;
  return (
    <span style={{
      background: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      borderRadius: "4px",
      padding: "2px 8px",
      fontSize: "11px",
      fontWeight: "bold",
      letterSpacing: "0.5px",
    }}>
      {severity}
    </span>
  );
};

export default SeverityBadge;
