import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Lấy profile của chính mình
export const getProfile = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            include: { homes: true }  // ví dụ: mỗi user có homes
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cập nhật profile của chính mình
export const updateProfile = async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: { id: req.user.id },
            data: {
                name: req.body.name,
                email: req.body.email
            }
        });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
