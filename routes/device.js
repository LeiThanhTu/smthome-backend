/**
 * @swagger
 * tags:
 *   name: Device
 *   description: Device management and control
 */

/**
 * @swagger
 * /devices:
 *   get:
 *     summary: Get all devices
 *     tags: [Device]
 *     responses:
 *       200:
 *         description: List of devices
 */

/**
 * @swagger
 * /devices:
 *   post:
 *     summary: Thêm thiết bị mới (chỉ ADMIN)
 *     tags: [Device]
 *     security:
 *       - bearerAuth: []
 */

/**
 * @swagger
 * /devices/{id}:
 *   patch:
 *     summary: Control device (ON/OFF)
 *     tags: [Device]
 *     parameters:
 *       - name: id
 *         in: path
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
 *               status:
 *                 type: string
 *                 enum: [ON, OFF]
 *     responses:
 *       200:
 *         description: Device updated
 *       404:
 *         description: Device not found
 */

/**
 * @swagger
 * /devices/{id}:
 *   delete:
 *     summary: Xóa thiết bị (chỉ ADMIN)
 *     tags: [Device]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */

import express from 'express';
import {
    getAllDevices,
    createDevice,
    updateDeviceStatus,
    deleteDevice
} from '../controllers/deviceController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect(['ADMIN', 'ADULT']), getAllDevices);
router.post('/', protect(['ADMIN']), createDevice);
router.patch('/:id', protect(['ADMIN', 'ADULT']), updateDeviceStatus);
router.delete('/:id', protect(['ADMIN']), deleteDevice);

export default router;
