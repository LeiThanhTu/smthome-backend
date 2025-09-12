import Device from "../models/Device.js";
import Room from "../models/Room.js";

export const getAllDevices = async (req, res) => {
  try {
    console.log("Fetching all devices...");
    let devices;
    if (req.query.roomId) {
      devices = await Device.findAll({
        where: { roomId: req.query.roomId },
        include: [{ model: Room, as: "room" }],
      });
    } else {
      devices = await Device.findAll({
        include: [{ model: Room, as: "room" }],
      });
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
    const { name, type, status, roomId } = req.body;
    const device = await Device.create({
      name,
      type,
      status: status === true || status === "ON" ? "ON" : "OFF",
      roomId: roomId || null,
    });
    res.status(201).json(device);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Bật/tắt device (ADMIN, ADULT)
export const updateDeviceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // boolean hoặc "ON" | "OFF"
    const device = await Device.update(
      { status: status === true || status === "ON" ? "ON" : "OFF" },
      { where: { id } }
    );
    const updatedDevice = await Device.findByPk(id);
    res.json(updatedDevice);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

// Xóa device (ADMIN)
export const deleteDevice = async (req, res) => {
  try {
    const { id } = req.params;
    await Device.destroy({ where: { id } });
    res.json({ message: "Device deleted" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
