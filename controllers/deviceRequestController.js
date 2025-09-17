import DeviceRequest from "../models/DeviceRequest.js";
import Device from "../models/Device.js";
import User from "../models/User.js";
import { io } from "../server.js"; // Import io từ server.js

// Lấy tất cả các yêu cầu điều khiển thiết bị (chỉ ADMIN)
export const getDeviceRequests = async (req, res) => {
  try {
    const requests = await DeviceRequest.findAll({
      include: [
        {
          model: User,
          as: "requester",
          attributes: ["id", "fullName", "email", "role"],
        },
        {
          model: Device,
          as: "device",
          attributes: ["id", "name", "type", "status", "isRestricted"],
        },
      ],
      order: [["createdAt", "DESC"]], // Sắp xếp theo thời gian mới nhất
    });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Duyệt yêu cầu điều khiển thiết bị (chỉ ADMIN)
export const approveDeviceRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await DeviceRequest.findByPk(id);

    if (!request) {
      return res.status(404).json({ message: "Yêu cầu không tồn tại" });
    }

    if (request.status !== "PENDING") {
      return res
        .status(400)
        .json({ message: "Yêu cầu đã được xử lý hoặc không ở trạng thái chờ" });
    }

    // Cập nhật trạng thái yêu cầu
    request.status = "APPROVED";
    request.responseTime = new Date();
    await request.save();

    // Thực hiện điều khiển thiết bị thực tế
    const device = await Device.findByPk(request.deviceId);
    if (device) {
      device.status = request.requestedStatus;
      await device.save();

      // Gửi thông báo đến người yêu cầu qua Socket.IO
      io.to(request.requesterId).emit("deviceRequestUpdated", {
        requestId: request.id,
        status: "APPROVED",
        deviceName: device.name,
        newStatus: device.status,
      });

      // Gửi thông báo chung đến ADMIN để cập nhật danh sách
      io.emit("deviceRequestAdminUpdate", {
        requestId: request.id,
        status: "APPROVED",
      });

      console.log(
        `Device request ${request.id} for device ${device.name} approved. Device set to ${device.status}`
      );
    }

    res.json({
      message: "Yêu cầu đã được duyệt và thiết bị đã được điều khiển.",
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Từ chối yêu cầu điều khiển thiết bị (chỉ ADMIN)
export const rejectDeviceRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await DeviceRequest.findByPk(id);

    if (!request) {
      return res.status(404).json({ message: "Yêu cầu không tồn tại" });
    }

    if (request.status !== "PENDING") {
      return res
        .status(400)
        .json({ message: "Yêu cầu đã được xử lý hoặc không ở trạng thái chờ" });
    }

    // Cập nhật trạng thái yêu cầu
    request.status = "REJECTED";
    request.responseTime = new Date();
    await request.save();

    // Gửi thông báo đến người yêu cầu qua Socket.IO
    io.to(request.requesterId).emit("deviceRequestUpdated", {
      requestId: request.id,
      status: "REJECTED",
      deviceName: "", // Không cần gửi tên thiết bị nếu bị từ chối
    });

    // Gửi thông báo chung đến ADMIN để cập nhật danh sách
    io.emit("deviceRequestAdminUpdate", {
      requestId: request.id,
      status: "REJECTED",
    });

    console.log(`Device request ${request.id} rejected.`);

    res.json({ message: "Yêu cầu đã bị từ chối." });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

// Tạo yêu cầu điều khiển thiết bị mới
export const createDeviceRequest = async (req, res) => {
  const { deviceId, requestedStatus } = req.body;
  const requesterId = req.user.id; // Lấy ID người dùng từ token

  if (!deviceId || !requestedStatus) {
    return res
      .status(400)
      .json({ message: "Thiếu deviceId hoặc requestedStatus" });
  }

  try {
    const device = await Device.findByPk(deviceId);
    if (!device) {
      return res.status(404).json({ message: "Không tìm thấy thiết bị" });
    }

    // Kiểm tra xem đã có yêu cầu PENDING từ người dùng này cho thiết bị này chưa
    const existingPendingRequest = await DeviceRequest.findOne({
      where: {
        deviceId,
        requesterId,
        status: "PENDING",
      },
    });

    if (existingPendingRequest) {
      return res
        .status(409)
        .json({ message: "Đã có yêu cầu đang chờ xử lý cho thiết bị này" });
    }

    // Kiểm tra xem có yêu cầu REJECTED nào tồn tại không. Nếu có, xóa nó đi để cho phép gửi lại.
    const existingRejectedRequest = await DeviceRequest.findOne({
      where: {
        deviceId,
        requesterId,
        status: "REJECTED",
      },
    });

    if (existingRejectedRequest) {
      await existingRejectedRequest.destroy();
    }

    const deviceRequest = await DeviceRequest.create({
      deviceId,
      requesterId,
      requestedStatus,
      status: "PENDING",
    });

    // Gửi thông báo đến tất cả các ADMIN qua Socket.IO
    io.emit("newDeviceRequest", {
      requestId: deviceRequest.id,
      deviceId: device.id,
      deviceName: device.name,
      requesterName: req.user.fullName || req.user.email,
      requestedStatus: requestedStatus,
      createdAt: deviceRequest.createdAt,
    });

    res.status(201).json({
      message: "Yêu cầu điều khiển thiết bị đã được gửi thành công.",
      request: deviceRequest,
    });
  } catch (error) {
    console.error("Lỗi khi tạo yêu cầu điều khiển thiết bị:", error);
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};
