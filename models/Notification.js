import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";
import Device from "./Device.js";

const Notification = sequelize.define("Notification", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  deviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Device,
      key: "id",
    },
  },
  requesterId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: "id",
    },
  },
  requestedStatus: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  message: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM("pending", "approved", "rejected"),
    defaultValue: "pending",
  },
});

// Associations
Notification.belongsTo(User, { as: "requester", foreignKey: "requesterId" });
Notification.belongsTo(Device, { foreignKey: "deviceId" });

export default Notification;
