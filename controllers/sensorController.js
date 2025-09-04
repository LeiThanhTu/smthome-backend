// controllers/sensorController.js
import Sensor from '../models/Sensor.js';

// Lấy danh sách sensor
export const getSensors = async (req, res) => {
    try {
        const sensors = await Sensor.find();
        res.json(sensors);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
