import Notification from "../models/Notification.js";
import Device from "../models/Device.js";
import User from "../models/User.js";

export const getNotifications = async (req, res) => {
  try {
    const { role, id: userId } = req.user;
    let notifications;

    if (role === "ADMIN") {
      notifications = await Notification.findAll({
        include: [
          {
            model: User,
            as: "requester",
            attributes: ["id", "fullName", "email"],
          },
          { model: Device, attributes: ["id", "name", "status"] },
        ],
      });
    } else if (["ADULT", "CHILD"].includes(role)) {
      notifications = await Notification.findAll({
        where: { requesterId: userId },
        include: [
          {
            model: User,
            as: "requester",
            attributes: ["id", "fullName", "email"],
          },
          { model: Device, attributes: ["id", "name", "status"] },
        ],
      });
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(notifications);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createNotification = async (req, res) => {
  try {
    const { deviceId, requestedStatus, message } = req.body;
    const { id: requesterId } = req.user;

    if (!deviceId || !requestedStatus) {
      return res.status(400).json({
        message: "Thiếu thông tin bắt buộc: deviceId và requestedStatus",
      });
    }

    const device = await Device.findByPk(deviceId);
    if (!device) {
      return res.status(404).json({ message: "Thiết bị không tồn tại" });
    }

    const newNotification = await Notification.create({
      deviceId,
      requesterId,
      requestedStatus,
      message,
      status: "pending", // Mặc định là pending
    });

    res.status(201).json(newNotification);
  } catch (error) {
    console.error("Error creating notification:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const approveNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(id);

    if (!notification) {
      return res.status(404).json({ message: "Thông báo không tồn tại" });
    }

    if (notification.status !== "pending") {
      return res.status(400).json({ message: "Thông báo đã được xử lý" });
    }

    notification.status = "approved";
    await notification.save();

    // Cập nhật trạng thái thiết bị
    const device = await Device.findByPk(notification.deviceId);
    if (device) {
      device.status = notification.requestedStatus;
      await device.save();
    }

    res.json({
      message: "Thông báo đã được phê duyệt và thiết bị đã được cập nhật.",
    });
  } catch (error) {
    console.error("Error approving notification:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const rejectNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByPk(id);

    if (!notification) {
      return res.status(404).json({ message: "Thông báo không tồn tại" });
    }

    if (notification.status !== "pending") {
      return res.status(400).json({ message: "Thông báo đã được xử lý" });
    }

    notification.status = "rejected";
    await notification.save();

    res.json({ message: "Thông báo đã bị từ chối." });
  } catch (error) {
    console.error("Error rejecting notification:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
