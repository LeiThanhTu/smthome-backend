// models/Room.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Room = sequelize.define(
    'Room',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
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
        userId: {  // 🔑 Khóa ngoại liên kết đến User
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: 'rooms',
        timestamps: true, // sẽ có createdAt, updatedAt
    }
);

export default Room;
