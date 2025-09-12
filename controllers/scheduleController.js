// controllers/scheduleController.js
import Schedule from "../models/Schedule.js";

// Tạo lịch bật/tắt cho thiết bị
export const createSchedule = async (req, res) => {
  const { deviceId, time, action } = req.body;

  if (!deviceId || !time || !action) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const schedule = await Schedule.create({
      deviceId,
      time,
      action,
      createdBy: req.user.id, // lấy từ token
    });

    res.status(201).json({
      message: "Schedule created successfully",
      schedule,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.findAll();
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const updateSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    const { deviceId, time, action } = req.body;

    const schedule = await Schedule.update(
      { deviceId, time, action },
      { where: { id } }
    );

    const updatedSchedule = await Schedule.findByPk(id);
    res.json(updatedSchedule);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const deleteSchedule = async (req, res) => {
  try {
    const { id } = req.params;
    await Schedule.destroy({ where: { id } });
    res.json({ message: "Schedule deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
