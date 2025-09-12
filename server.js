import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/db.js";
import Room from "./models/Room.js";
import User from "./models/User.js";
import Sensor from "./models/Sensor.js";
import Schedule from "./models/Schedule.js";
import "./models/Device.js";
import "./models/associations.js";

// Import routes
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";
import adminRoutes from "./routes/admin.js";
import deviceRoutes from "./routes/device.js";
import roomRoutes from "./routes/room.js";
import scheduleRoutes from "./routes/schedule.js";
import sensorRoutes from "./routes/sensor.js";

sequelize
  .sync({ alter: true }) // Sử dụng alter: true để cập nhật bảng mà không xóa dữ liệu
  .then(() => console.log("✅ Database synced"))
  .catch((err) => console.error("❌ Error syncing database:", err));

// Import Swagger
import { swaggerSpec, swaggerUi } from "./swagger.js";

dotenv.config();
const app = express();

// Đặt endpoint Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Nếu muốn xuất file JSON
app.get("/api-json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/admin/rooms", roomRoutes);
app.use("/api/admin/schedules", scheduleRoutes);
app.use("/api/admin/sensors", sensorRoutes);

// Default route for testing
app.get("/", (req, res) => {
  res.send("✅ Smart Home API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running at: http://localhost:${PORT}`);
});
