// models/User.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("ADMIN", "ADULT", "CHILD", "GUEST"),
      defaultValue: "GUEST",
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: "/uploads/default-avatar.png", // Đường dẫn avatar mặc định
    },
    dateOfBirth: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    isBlocked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    resetToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resetTokenExpire: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

// User.hasMany(Room, { foreignKey: "userId", as: "rooms" }); // Đã chuyển sang associations.js

export default User;
