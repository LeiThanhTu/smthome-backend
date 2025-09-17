/**
 * @swagger
 * tags:
 *   name: Room
 *   description: Room management
 */

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Room]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of rooms
 *
 *   post:
 *     summary: Create new room
 *     tags: [Room]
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
 *     responses:
 *       201:
 *         description: Room created
 */

/**
 * @swagger
 * /api/rooms/{id}:
 *   put:
 *     summary: Update room by ID
 *     tags: [Room]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Room updated
 *
 *   delete:
 *     summary: Delete room by ID
 *     tags: [Room]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Room deleted
 */

import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getRooms,
  addRoom,
  updateRoom,
  deleteRoom,
  addRoomMembers,
  removeRoomMember,
} from "../controllers/roomController.js";

const router = express.Router();

// Quản lý room
router.get("/", protect(["ADMIN", "ADULT", "CHILD", "GUEST"]), getRooms);
router.post("/", protect(["ADMIN"]), addRoom); // chỉ ADMIN tạo phòng
router.post("/:id/members", protect(["ADMIN"]), addRoomMembers); // Thêm thành viên vào phòng
router.delete("/:id/members/:userId", protect(["ADMIN"]), removeRoomMember); // Xóa thành viên khỏi phòng
router.put("/:id", protect(["ADMIN"]), updateRoom);
router.delete("/:id", protect(["ADMIN"]), deleteRoom);

export default router;
