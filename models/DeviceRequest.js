import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";
import Device from "./Device.js";

const DeviceRequest = sequelize.define(
  "DeviceRequest",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    requesterId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
    deviceId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Device,
        key: "id",
      },
    },
    requestedStatus: {
      type: DataTypes.ENUM("ON", "OFF", "ACTIVE", "INACTIVE", "OPEN", "CLOSE"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED"),
      defaultValue: "PENDING",
      allowNull: false,
    },
    message: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "device_requests",
    timestamps: true,
  }
);

export default DeviceRequest;
