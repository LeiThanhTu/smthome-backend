/**
 * @swagger
 * tags:
 *   name: Sensor
 *   description: Sensor management
 */

/**
 * @swagger
 * /api/sensors:
 *   get:
 *     summary: Get all sensors
 *     tags: [Sensor]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of sensors
 *
 *   post:
 *     summary: Create new sensor
 *     tags: [Sensor]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               roomId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Sensor created
 */

/**
 * @swagger
 * /api/sensors/{id}:
 *   put:
 *     summary: Update sensor by ID
 *     tags: [Sensor]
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
 *         description: Sensor updated
 *
 *   delete:
 *     summary: Delete sensor by ID
 *     tags: [Sensor]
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
 *         description: Sensor deleted
 */

import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { getSensors } from '../controllers/sensorController.js';

const router = express.Router();

// Quản lý sensor
router.get('/', protect(['ADMIN', 'ADULT', 'CHILD']), getSensors);

export default router;
