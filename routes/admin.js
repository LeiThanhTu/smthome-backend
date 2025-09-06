import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
} from '../controllers/adminController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Quản lý user (chỉ ADMIN)
 */

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Lấy danh sách toàn bộ user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách user
 */
router.get('/users', protect(['ADMIN']), getAllUsers);
/**
 * @swagger
 * /api/admin/users:
 *   post:
 *     summary: Tạo user mới (chỉ ADMIN)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 */
router.post('/users', protect(['ADMIN']), createUser);
/**
 * @swagger
 * /api/admin/users/{id}:
 *   put:
 *     summary: Cập nhật user (chỉ ADMIN)
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */
router.put('/users/:id', protect(['ADMIN']), updateUser);
/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Xoá một user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID user cần xoá
 *     responses:
 *       200:
 *         description: User deleted
 */
router.delete('/users/:id', protect(['ADMIN']), deleteUser);

export default router;
