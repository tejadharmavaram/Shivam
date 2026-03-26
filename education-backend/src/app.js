const express = require("express");
const cors = require("cors");
const sequelize = require("./config/sequelize");

// ⭐ Import Routes
const feeRoutes = require("./modules/fees/routes/fee.routes");
const studentRoutes = require("./modules/students/routes/student.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// ⭐ Register Routes
console.log("FeeRoutes =", feeRoutes);
console.log("Type of FeeRoutes =", typeof feeRoutes);
console.log("StudentRoutes =", studentRoutes);
console.log("Type of StudentRoutes =", typeof studentRoutes);

app.use("/api/fees", feeRoutes);
app.use("/api/students", studentRoutes);

// ⭐ Server Start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database Connected");

    await sequelize.sync();
    console.log("✅ DB Synced");

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });

  } catch (error) {
    console.error("❌ Startup Error:", error);
  }
};

startServer();