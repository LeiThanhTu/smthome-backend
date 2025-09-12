import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getProfile, updateProfile } from "../controllers/userController.js";
import {
  getAllUsers,
  getUserById,
  getMe,
} from "../controllers/userController.js";

const router = express.Router();

// Lấy thông tin user đang đăng nhập (phải đặt trước /:id)
router.get("/me", protect(["ADMIN", "ADULT", "CHILD"]), getMe);

// Lấy danh sách tất cả user (ADMIN)
router.get("/", protect(["ADMIN"]), getAllUsers);

// Lấy profile của chính mình (phải đặt trước /:id)
router.get("/profile", protect(["ADMIN", "ADULT", "CHILD"]), getProfile);

// Lấy chi tiết user theo id (ADMIN)
router.get("/:id", protect(["ADMIN"]), getUserById);

/**
 * @swagger
 * tags:
 *   name: User
 *   description: Quản lý tài khoản cá nhân
 */

/**
 * @swagger
 * /api/users/profile:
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
 *               fullName:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated
 */
router.put("/profile", protect(["ADMIN", "ADULT"]), updateProfile);

export default router;
