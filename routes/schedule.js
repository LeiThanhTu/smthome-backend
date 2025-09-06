/**
 * @swagger
 * tags:
 *   name: Schedule
 *   description: Schedule management
 */

/**
 * @swagger
 * /api/schedules:
 *   get:
 *     summary: Get all schedules
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of schedules
 *
 *   post:
 *     summary: Create new schedule
 *     tags: [Schedule]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               deviceId:
 *                 type: string
 *               action:
 *                 type: string
 *                 enum: [ON, OFF]
 *               time:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Schedule created
 */

/**
 * @swagger
 * /api/schedules/{id}:
 *   put:
 *     summary: Update schedule by ID
 *     tags: [Schedule]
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
 *         description: Schedule updated
 *
 *   delete:
 *     summary: Delete schedule by ID
 *     tags: [Schedule]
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
 *         description: Schedule deleted
 */

import express from 'express';
import { protect } from '../middlewares/authMiddleware.js';
import { createSchedule, getSchedules } from '../controllers/scheduleController.js';

const router = express.Router();

// Quản lý schedule
router.post('/', protect(['ADMIN', 'ADULT']), createSchedule);
router.get('/', protect(['ADMIN', 'ADULT', 'CHILD']), getSchedules);

export default router;
