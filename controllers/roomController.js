// controllers/roomController.js
import Room from '../models/Room.js';

// Lấy danh sách phòng
export const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

export const addRoom = async (req, res) => {
    try {
        const { name, description } = req.body;
        const room = new Room({ name, description });
        await room.save();
        res.status(201).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};