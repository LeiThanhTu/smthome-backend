import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/db.js";
// Explicitly import models in dependency order
import User from "./models/User.js";
import Room from "./models/Room.js";
import Device from "./models/Device.js";
import Schedule from "./models/Schedule.js";
import UserRoom from "./models/UserRoom.js"; // UserRoom depends on User and Room
import Notification from "./models/Notification.js"; // Notification depends on User and Device

// Import associations (which should now only contain cross-model relationships)
import "./models/associations.js";

// Import routes
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/user.js";
import adminRoutes from "./routes/admin.js";
import deviceRoutes from "./routes/device.js";
import roomRoutes from "./routes/room.js";
import scheduleRoutes from "./routes/schedule.js";
import energyRoutes from "./routes/energy.js"; // Import energy routes
import notificationRoutes from "./routes/notification.js"; // Import notification routes
import deviceRequestRoutes from "./routes/deviceRequest.js"; // Import device request routes
// import mqttRoutes from "./routes/mqtt.js"; // Import MQTT routes
// import mqttClient from "./mqttClient.js"; // Import MQTT client

import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
// app.use("/api/admin", adminRoutes);
app.use("/api/devices", deviceRoutes);
console.log("Registering room routes...");
app.use("/api/rooms", roomRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/energy", energyRoutes); // Use energy routes
app.use("/api/notifications", notificationRoutes); // Use notification routes
app.use("/api/devicerequests", deviceRequestRoutes); // Use device request routes
//app.use("/api/mqtt", mqttRoutes); // Sử dụng MQTT routes

// Default route for testing
app.get("/", (req, res) => {
  res.send("✅ Smart Home API is running...");
});

const PORT = process.env.PORT || 3000;

// Thay đổi app.listen thành http.createServer và khởi tạo Socket.IO
import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*", // Cho phép tất cả các origin trong môi trường phát triển
    methods: ["GET", "POST"],
  },
});

const userSocketMap = new Map(); // Map để lưu trữ userId -> socketId

io.on("connection", (socket) => {
  console.log("⚡️ a user connected");

  // Khi người dùng gửi userId của họ sau khi đăng nhập
  socket.on("setUserId", (userId) => {
    userSocketMap.set(userId, socket.id);
    console.log(`User ${userId} connected with socket ID ${socket.id}`);
  });

  socket.on("disconnect", () => {
    console.log("🔥 user disconnected");
    // Xóa userId khỏi map khi người dùng ngắt kết nối
    for (let [userId, socketId] of userSocketMap.entries()) {
      if (socketId === socket.id) {
        userSocketMap.delete(userId);
        console.log(`User ${userId} disconnected.`);
        break;
      }
    }
  });
});

io.to = (userId) => {
  const socketId = userSocketMap.get(userId);
  return socketId ? io.sockets.to(socketId) : { emit: () => {} }; // Trả về một đối tượng rỗng nếu không tìm thấy socketId
};

httpServer.listen(PORT, () => {
  console.log(`✅ Server is running at: http://localhost:${PORT}`);
});

// Export io để sử dụng trong mqttClient.js và các controller
export { io };
