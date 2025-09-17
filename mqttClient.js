// import mqtt from "mqtt";
// import Sensor from "./models/Sensor.js";
// import Device from "./models/Device.js";
// import { io } from "./server.js"; // Import io object

// const MQTT_BROKER_URL =
//   process.env.MQTT_BROKER_URL || "mqtt://broker.hivemq.com";

// const client = mqtt.connect(MQTT_BROKER_URL);

// client.on("connect", () => {
//   console.log("✅ MQTT Client Connected");
//   client.subscribe("smarthome/sensor/#", (err) => {
//     if (!err) {
//       console.log("Subscribed to smarthome/sensor/#");
//     }
//   });
//   client.subscribe("smarthome/device/door_status", (err) => {
//     if (!err) {
//       console.log("Subscribed to smarthome/device/door_status");
//     }
//   });
//   client.subscribe("smarthome/device/garage_status", (err) => {
//     if (!err) {
//       console.log("Subscribed to smarthome/device/garage_status");
//     }
//   });
// });

// client.on("message", async (topic, message) => {
//   console.log(
//     `Received message from topic: ${topic}, message: ${message.toString()}`
//   );

//   // Handle sensor data
//   if (topic.startsWith("smarthome/sensor/")) {
//     const sensorType = topic.split("/").pop();
//     try {
//       const newSensorData = await Sensor.create({
//         type: sensorType,
//         value: message.toString(),
//         timestamp: new Date(),
//       });
//       console.log(`Sensor data saved: ${sensorType} - ${message.toString()}`);
//       io.emit("sensorData", newSensorData); // Emit data to frontend
//     } catch (error) {
//       console.error("Error saving sensor data:", error);
//     }
//   }

//   // Handle device status (door, garage)
//   if (topic === "smarthome/device/door_status") {
//     try {
//       const door = await Device.findOne({ where: { name: "Cửa ra vào" } });
//       if (door) {
//         door.status = message.toString() === "open" ? "on" : "off";
//         await door.save();
//         console.log(`Door status updated to: ${door.status}`);
//         io.emit("deviceStatus", { name: "Cửa ra vào", status: door.status }); // Emit status to frontend
//       } else {
//         console.warn("Door device not found in DB");
//       }
//     } catch (error) {
//       console.error("Error updating door status:", error);
//     }
//   } else if (topic === "smarthome/device/garage_status") {
//     try {
//       const garage = await Device.findOne({ where: { name: "Cửa gara" } });
//       if (garage) {
//         garage.status = message.toString() === "open" ? "on" : "off";
//         await garage.save();
//         console.log(`Garage status updated to: ${garage.status}`);
//         io.emit("deviceStatus", { name: "Cửa gara", status: garage.status }); // Emit status to frontend
//       } else {
//         console.warn("Garage device not found in DB");
//       }
//     } catch (error) {
//       console.error("Error updating garage status:", error);
//     }
//   }
// });

// client.on("error", (err) => {
//   console.error("MQTT Client Error:", err);
// });

// export default client;
