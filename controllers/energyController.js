import Device from "../models/Device.js";

export const getEnergyConsumption = async (req, res) => {
  try {
    // For now, let's return some dummy data
    // In a real application, you would fetch this from a database
    // and calculate based on device usage logs.
    const dummyData = {
      daily: [
        { date: "2025-09-10", consumption: 10, cost: 20000 },
        { date: "2025-09-11", consumption: 12, cost: 24000 },
        { date: "2025-09-12", consumption: 8, cost: 16000 },
        { date: "2025-09-13", consumption: 15, cost: 30000 },
        { date: "2025-09-14", consumption: 11, cost: 22000 },
      ],
      monthly: [
        { month: "2025-07", consumption: 300, cost: 600000 },
        { month: "2025-08", consumption: 320, cost: 640000 },
        { month: "2025-09", consumption: 310, cost: 620000 },
      ],
    };
    res.json(dummyData);
  } catch (error) {
    console.error("Error fetching energy consumption:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
