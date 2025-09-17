import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getDeviceRequests,
  approveDeviceRequest,
  rejectDeviceRequest,
  createDeviceRequest,
} from "../controllers/deviceRequestController.js"; // Sẽ tạo controller này sau

const router = express.Router();

// Các route chỉ dành cho ADMIN
router.route("/").get(protect(["ADMIN"]), getDeviceRequests);
router
  .route("/")
  .post(protect(["GUEST", "CHILD", "ADULT"]), createDeviceRequest);

router.route("/:id/approve").patch(protect(["ADMIN"]), approveDeviceRequest);

router.route("/:id/reject").patch(protect(["ADMIN"]), rejectDeviceRequest);

export default router;
