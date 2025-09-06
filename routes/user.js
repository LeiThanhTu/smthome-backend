import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/userController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: User
 *   description: Quản lý tài khoản cá nhân
 */

/**
 * @swagger
 * /api/user/profile:
 *   get:
 *     summary: Xem thông tin cá nhân
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thông tin user
 */
router.get('/profile', protect(['ADMIN', 'ADULT', 'CHILD']), getProfile);

/**
 * @swagger
 * /api/user/profile:
 *   put:
 *     summary: Cập nhật thông tin cá nhân
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated
 */
router.put('/profile', protect(['ADMIN', 'ADULT']), updateProfile);

export default router;
