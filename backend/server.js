const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const threatRoutes = require("./routes/threatRoutes");
const statsRoutes = require("./routes/statsRoutes");
const { simulateThreat } = require("./controllers/simulatorController");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Routes
app.use("/api/threats", threatRoutes);
app.use("/api/stats", statsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CyberWatch API is running" });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Socket.IO - Real-time threat simulation
io.on("connection", (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  // Send a simulated threat event every 3 seconds
  const intervalId = setInterval(async () => {
    const threat = await simulateThreat();
    if (threat) {
      socket.emit("newThreat", threat);
    }
  }, 3000);

  socket.on("disconnect", () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
    clearInterval(intervalId);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 CyberWatch server running on port ${PORT}`);
});
