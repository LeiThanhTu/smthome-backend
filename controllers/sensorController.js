// controllers/sensorController.js
import Sensor from "../models/Sensor.js";

// Lấy danh sách sensor
export const getSensors = async (req, res) => {
  try {
    const sensors = await Sensor.findAll();
    res.json(sensors);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Tạo sensor mới
export const createSensor = async (req, res) => {
  try {
    const { type, value, roomId } = req.body;
    const sensor = await Sensor.create({ type, value, roomId });
    res.status(201).json(sensor);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Cập nhật sensor
export const updateSensor = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, value, roomId } = req.body;

    const sensor = await Sensor.update(
      { type, value, roomId },
      { where: { id } }
    );

    const updatedSensor = await Sensor.findByPk(id);
    res.json(updatedSensor);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Xóa sensor
export const deleteSensor = async (req, res) => {
  try {
    const { id } = req.params;
    await Sensor.destroy({ where: { id } });
    res.json({ message: "Sensor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
