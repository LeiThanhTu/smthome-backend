import User from "./User.js";
import Room from "./Room.js";
import Schedule from "./Schedule.js";
import Device from "./Device.js";
import UserRoom from "./UserRoom.js"; // Import UserRoom
import Notification from "./Notification.js"; // Import Notification
import DeviceRequest from "./DeviceRequest.js"; // Import DeviceRequest

// Quan hệ User – Room (Many-to-Many thông qua UserRoom)
User.belongsToMany(Room, { through: UserRoom, foreignKey: "userId" });
Room.belongsToMany(User, { through: UserRoom, foreignKey: "roomId" });

// Quan hệ Room – Schedule
Room.hasMany(Schedule, { foreignKey: "roomId", onDelete: "CASCADE" });
Schedule.belongsTo(Room, { foreignKey: "roomId" });

// Quan hệ Room – Device
Room.hasMany(Device, {
  foreignKey: "roomId",
  onDelete: "CASCADE",
  as: "devices",
});
Device.belongsTo(Room, { foreignKey: "roomId" });

// Quan hệ DeviceRequest - User
DeviceRequest.belongsTo(User, { foreignKey: "requesterId", as: "requester" });
User.hasMany(DeviceRequest, { foreignKey: "requesterId" });

// Quan hệ DeviceRequest - Device
DeviceRequest.belongsTo(Device, { foreignKey: "deviceId", as: "device" });
Device.hasMany(DeviceRequest, { foreignKey: "deviceId" });

export { User, Room, Schedule, Device, Notification };
