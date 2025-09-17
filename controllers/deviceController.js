import Device from "../models/Device.js";
import Room from "../models/Room.js";
import User from "../models/User.js"; // Import User
import UserRoom from "../models/UserRoom.js"; // Import UserRoom
import DeviceRequest from "../models/DeviceRequest.js"; // Import DeviceRequest
import { io } from "../server.js"; // Import io từ server.js

export const getAllDevices = async (req, res) => {
  try {
    console.log("Fetching all devices...");
    let devices;
    const { role, id: userId } = req.user;

    if (["ADMIN", "ADULT", "CHILD"].includes(role)) {
      // ADMIN, ADULT, CHILD có thể xem tất cả các thiết bị
      devices = await Device.findAll({
        include: [
          {
            model: Room,
            include: [
              {
                model: User,
                through: { attributes: [] },
                attributes: ["id", "fullName", "email"],
              },
            ],
          },
        ],
      });
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }
    console.log("Devices found:", devices.length);
    res.json(devices);
  } catch (error) {
    console.error("Error in getAllDevices:", error);
    res.status(500).json({ message: error.message });
  }
};

// Thêm device mới (ADMIN)
export const createDevice = async (req, res) => {
  try {
    const {
      name,
      type,
      status,
      roomId,
      value,
      unit,
      minThreshold,
      maxThreshold,
      isRestricted, // Thêm trường isRestricted
    } = req.body;

    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền tạo thiết bị" });
    }

    if (roomId) {
      const room = await Room.findByPk(roomId);
      if (!room) {
        return res.status(404).json({ message: "Phòng không tồn tại" });
      }
    }

    const device = await Device.create({
      name,
      type,
      status:
        status === true ||
        status === "ON" ||
        status === "ACTIVE" ||
        status === "OPEN" ||
        status === "CLOSE"
          ? status
          : "OFF",
      roomId: roomId || null,
      value,
      unit,
      minThreshold,
      maxThreshold,
      isRestricted: typeof isRestricted === "boolean" ? isRestricted : false, // Đặt giá trị cho isRestricted
    });
    res.status(201).json(device);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Cập nhật device
export const updateDevice = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      type,
      status,
      roomId,
      value,
      unit,
      minThreshold,
      maxThreshold,
      isRestricted, // Thêm trường isRestricted để cập nhật
    } = req.body;

    const device = await Device.findByPk(id, {
      include: [{ model: Room, include: [User] }],
    });
    if (!device) {
      return res.status(404).json({ message: "Thiết bị không tồn tại" });
    }

    const { role, id: userId, isBlocked } = req.user;

    if (isBlocked) {
      return res.status(403).json({
        message:
          "Tài khoản của bạn đã bị chặn và không thể điều khiển thiết bị.",
      });
    }

    let canDirectlyControl = false;
    let needsRequest = false;
    let existingApprovedRequest = null; // Biến mới để lưu yêu cầu đã được phê duyệt

    if (role === "ADMIN") {
      canDirectlyControl = true;
    } else {
      // Kiểm tra xem có yêu cầu đã được phê duyệt đang chờ xử lý hay không
      existingApprovedRequest = await DeviceRequest.findOne({
        where: {
          requesterId: userId,
          deviceId: device.id,
          requestedStatus: status,
          status: "APPROVED",
        },
      });

      if (existingApprovedRequest) {
        canDirectlyControl = true; // Nếu có yêu cầu đã được phê duyệt, người dùng có thể điều khiển trực tiếp
      } else if (["ADULT", "CHILD"].includes(role)) {
        // Đối với ADULT/CHILD, kiểm tra xem họ có quyền điều khiển trực tiếp thiết bị này không
        const isMemberOfRoom = await UserRoom.findOne({
          where: {
            userId: userId,
            roomId: device.roomId,
          },
        });

        if (isMemberOfRoom && !device.isRestricted) {
          // Nếu là thành viên của phòng VÀ thiết bị không bị hạn chế
          canDirectlyControl = true;
        } else {
          needsRequest = true; // Cần yêu cầu nếu không phải thành viên hoặc bị hạn chế
        }
      } else if (role === "GUEST" || device.isRestricted) {
        needsRequest = true; // GUEST hoặc thiết bị bị giới hạn luôn cần yêu cầu
      }
    }

    if (needsRequest && !canDirectlyControl) {
      // Tạo yêu cầu mới chỉ khi không có yêu cầu được phê duyệt và cần yêu cầu
      const newRequest = await DeviceRequest.create({
        requesterId: userId,
        deviceId: device.id,
        requestedStatus: status, // Trạng thái mà người dùng yêu cầu
        status: "PENDING",
        message: req.body.message || "Yêu cầu điều khiển thiết bị.",
      });

      // Gửi thông báo đến ADMINs qua Socket.IO
      io.emit("newDeviceRequest", {
        requestId: newRequest.id,
        requesterName: req.user.fullName || req.user.email,
        deviceName: device.name,
        requestedStatus: status,
        message: newRequest.message,
      });

      console.log(
        `New device request from ${
          req.user.fullName || req.user.email
        } for device ${device.name}: ${status}`
      );

      return res.status(202).json({
        message:
          "Yêu cầu điều khiển thiết bị đã được gửi và đang chờ Admin duyệt.",
        requestId: newRequest.id,
      });
    }

    if (!canDirectlyControl) {
      return res
        .status(403)
        .json({ message: "Bạn không có quyền điều khiển thiết bị này." });
    }

    // Logic cập nhật thiết bị gốc (chỉ khi canDirectlyControl là true)
    device.name = name || device.name;
    device.type = type || device.type;
    device.status = status || device.status;
    device.roomId = roomId || device.roomId;
    device.value = value || device.value;
    device.unit = unit || device.unit;
    device.minThreshold = minThreshold || device.minThreshold;
    device.maxThreshold = maxThreshold || device.maxThreshold;
    device.isRestricted =
      typeof isRestricted === "boolean" ? isRestricted : device.isRestricted; // Cập nhật isRestricted

    await device.save();

    // Nếu có yêu cầu đã được phê duyệt và đã sử dụng, hãy xóa nó
    if (existingApprovedRequest) {
      await existingApprovedRequest.destroy();
    }

    res.json(device);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};

// Xóa device (ADMIN)
export const deleteDevice = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Chỉ ADMIN mới có quyền xóa thiết bị" });
    }

    await Device.destroy({ where: { id } });
    res.json({ message: "Device deleted" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
