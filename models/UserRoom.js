import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const UserRoom = sequelize.define(
  "UserRoom",
  {
    userId: {
      type: DataTypes.UUID,
      references: {
        model: "users", // Tên bảng của User
        key: "id",
      },
      allowNull: false,
    },
    roomId: {
      type: DataTypes.UUID,
      references: {
        model: "rooms", // Tên bảng của Room
        key: "id",
      },
      allowNull: false,
    },
  },
  {
    tableName: "user_rooms",
    timestamps: false, // Bỏ qua timestamps cho bảng trung gian
  }
);

export default UserRoom;
