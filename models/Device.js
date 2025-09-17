import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Room from "./Room.js"; // Cần import Room để tham chiếu trong định nghĩa cột

const Device = sequelize.define(
  "Device",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false, // tên thiết bị (VD: Đèn phòng khách)
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false, // loại thiết bị (VD: light, fan, sensor...)
    },
    value: {
      type: DataTypes.FLOAT,
      allowNull: true, // Giá trị hiện tại của cảm biến
    },
    unit: {
      type: DataTypes.STRING,
      allowNull: true, // Đơn vị đo (VD: %, °C, lux)
    },
    minThreshold: {
      type: DataTypes.FLOAT,
      allowNull: true, // Ngưỡng dưới cho cảm biến
    },
    maxThreshold: {
      type: DataTypes.FLOAT,
      allowNull: true, // Ngưỡng trên cho cảm biến
    },
    status: {
      type: DataTypes.ENUM("ON", "OFF", "ACTIVE", "INACTIVE", "OPEN", "CLOSE"), // Mở rộng trạng thái
      defaultValue: "OFF", // mặc định tắt
    },
    isRestricted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false, // Mặc định là không bị giới hạn
    },
    roomId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: Room,
        key: "id",
      },
    },
  },
  {
    tableName: "devices",
    timestamps: true,
  }
);

// Device.belongsTo(Room, { foreignKey: "roomId", as: "room" }); // Đã chuyển sang associations.js

export default Device;
