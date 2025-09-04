// controllers/scheduleController.js
import Schedule from '../models/Schedule.js';

// Tạo lịch bật/tắt cho thiết bị
export const createSchedule = async (req, res) => {
    const { deviceId, time, action } = req.body;

    if (!deviceId || !time || !action) {
        return res.status(400).json({ message: 'Missing fields' });
    }

    try {
        const schedule = new Schedule({
            deviceId,
            time,
            action,
            createdBy: req.user.id, // lấy từ token
        });
        await schedule.save();

        res.status(201).json({
            message: 'Schedule created successfully',
            schedule,
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
export const getSchedules = async (req, res) => {
    try {
        const schedules = await Schedule.find().populate('user').populate('device');
        res.json(schedules);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};