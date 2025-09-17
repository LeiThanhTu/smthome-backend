import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getProfile,
  updateProfile,
  getAllUsers,
  getUserById,
  getMe,
  getHomeOverview,
  createUser,
  updateUser,
  deleteUser,
  getMyDeviceRequests, // Thêm hàm mới
} from "../controllers/userController.js";
import { upload } from "../config/multerConfig.js"; // Import upload middleware từ file cấu hình riêng

const router = express.Router();

// Lấy thông tin user đang đăng nhập (phải đặt trước /:id)
router.get("/me", protect(["ADMIN", "ADULT", "CHILD"]), getMe);

// Lấy danh sách tất cả user (ADMIN)
router.get("/", protect(["ADMIN"]), getAllUsers);

// Tạo user mới (ADMIN)
router.post("/", protect(["ADMIN"]), createUser);

// Lấy profile của chính mình (phải đặt trước /:id)
router.get("/profile", protect(["ADMIN", "ADULT", "CHILD"]), getProfile);

// Lấy các yêu cầu điều khiển thiết bị của chính mình (tất cả user đã đăng nhập)
router.get(
  "/requests",
  protect(["ADMIN", "ADULT", "CHILD", "GUEST"]),
  getMyDeviceRequests
); // Thêm route mới

// Home overview MUST be before "/:id" to avoid being treated as an id
router.get(
  "/home",
  protect(["ADMIN", "ADULT", "CHILD", "GUEST"]),
  getHomeOverview
);

// Lấy chi tiết user theo id (ADMIN)
router.get("/:id", protect(["ADMIN"]), getUserById);

/**
 * @swagger
 * /api/users/home:
 *   get:
 *     summary: Lấy tổng quan ngôi nhà (dữ liệu giới hạn cho GUEST)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tổng quan ngôi nhà
 */
// (moved above)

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
 *       400:
 *         description: Invalid input
 *       403:
 *         description: Forbidden
 */
// Loại bỏ route trùng lặp
// router.put("/profile", protect(["ADMIN", "ADULT", "CHILD"]), updateProfile);

// Cập nhật profile của chính mình
router.put(
  "/profile",
  protect(["ADMIN", "ADULT", "CHILD", "GUEST"]), // Bảo vệ route
  upload.single("avatar"), // Middleware Multer để xử lý file 'avatar'
  updateProfile
);

// Cập nhật user (ADMIN)
router.put("/:id", protect(["ADMIN"]), upload.single("avatar"), updateUser);

// Xóa user (ADMIN)
router.delete("/:id", protect(["ADMIN"]), deleteUser);

export default router;
