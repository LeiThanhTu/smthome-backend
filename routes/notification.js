import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getNotifications,
  createNotification,
  approveNotification,
  rejectNotification,
} from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", protect(["ADMIN", "ADULT", "CHILD"]), getNotifications);
router.post("/", protect(["ADULT", "CHILD"]), createNotification);
router.put("/:id/approve", protect(["ADMIN"]), approveNotification);
router.put("/:id/reject", protect(["ADMIN"]), rejectNotification);

export default router;
