// import express from "express";
// import mqttClient from "../mqttClient.js";

// const router = express.Router();

// // Route để điều khiển cửa
// router.post("/control/door", (req, res) => {
//   const { command } = req.body; // 'open' hoặc 'close'
//   if (command === "open" || command === "close") {
//     mqttClient.publish("smarthome/control/door", command);
//     res.status(200).json({ message: `Door ${command} command sent` });
//   } else {
//     res
//       .status(400)
//       .json({ error: "Invalid door command. Use 'open' or 'close'." });
//   }
// });

// // Route để điều khiển gara
// router.post("/control/garage", (req, res) => {
//   const { command } = req.body; // 'open' hoặc 'close'
//   if (command === "open" || command === "close") {
//     mqttClient.publish("smarthome/control/garage", command);
//     res.status(200).json({ message: `Garage ${command} command sent` });
//   } else {
//     res
//       .status(400)
//       .json({ error: "Invalid garage command. Use 'open' or 'close'." });
//   }
// });

// // Route để điều khiển đèn LED
// router.post("/control/led", (req, res) => {
//   const { command } = req.body; // 'on' hoặc 'off'
//   if (command === "on" || command === "off") {
//     mqttClient.publish("smarthome/control/led", command);
//     res.status(200).json({ message: `LED ${command} command sent` });
//   } else {
//     res.status(400).json({ error: "Invalid LED command. Use 'on' or 'off'." });
//   }
// });

// // Route để điều khiển quạt FAN
// router.post("/control/fan", (req, res) => {
//   const { command } = req.body; // 'on' hoặc 'off'
//   if (command === "on" || command === "off") {
//     mqttClient.publish("smarthome/control/fan", command);
//     res.status(200).json({ message: `FAN ${command} command sent` });
//   } else {
//     res.status(400).json({ error: "Invalid FAN command. Use 'on' or 'off'." });
//   }
// });

// // Route để điều khiển còi BUZZER
// router.post("/control/buzzer", (req, res) => {
//   const { command } = req.body; // 'on' hoặc 'off'
//   if (command === "on" || command === "off") {
//     mqttClient.publish("smarthome/control/buzzer", command);
//     res.status(200).json({ message: `Buzzer ${command} command sent` });
//   } else {
//     res
//       .status(400)
//       .json({ error: "Invalid Buzzer command. Use 'on' or 'off'." });
//   }
// });

// export default router;
