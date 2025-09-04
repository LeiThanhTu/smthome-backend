import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getAllDevices = async (req, res) => {
    try {
        const devices = await prisma.device.findMany({ where: { homeId: req.query.homeId } });
        res.json(devices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Thêm device mới (ADMIN)
export const createDevice = async (req, res) => {
    try {
        const { name, type, status, roomId } = req.body;
        const device = await prisma.device.create({
            data: { name, type, status: status || 'OFF', roomId }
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
        const { status } = req.body; // "ON" | "OFF"
        const device = await prisma.device.update({
            where: { id: parseInt(id) },
            data: { status }
        });
        res.json(device);
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
};

// Xóa device (ADMIN)
export const deleteDevice = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.device.delete({ where: { id: parseInt(id) } });
        res.json({ message: "Device deleted" });
    } catch (err) {
        res.status(404).json({ message: err.message });
    }
};
