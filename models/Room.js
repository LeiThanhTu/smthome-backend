// models/Room.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Room = sequelize.define(
  "Room",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "rooms",
    timestamps: true, // sẽ có createdAt, updatedAt
  }
);

// Room.belongsTo(User, { foreignKey: "userId", as: "owner" }); // Đã chuyển sang associations.js
// Room.hasMany(Device, { foreignKey: "roomId", as: "devices" }); // Đã chuyển sang associations.js

export default Room;
