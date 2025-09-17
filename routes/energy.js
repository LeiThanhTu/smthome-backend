import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { getEnergyConsumption } from "../controllers/energyController.js";

const router = express.Router();

router.get("/consumption", protect(["ADMIN", "ADULT"]), getEnergyConsumption);

export default router;
