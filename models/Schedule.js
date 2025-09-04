// models/Schedule.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Room from './Room.js';

const Schedule = sequelize.define(
    'Schedule',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        time: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        action: {
            type: DataTypes.ENUM('ON', 'OFF'),
            allowNull: false,
        },
        deviceId: {
            type: DataTypes.INTEGER, // tạm lưu ID device (sau này có model Device thì liên kết)
            allowNull: false,
        },
    },
    {
        tableName: 'schedules',
        timestamps: true,
    }
);

// Một Room có thể có nhiều lịch bật/tắt
Room.hasMany(Schedule, { foreignKey: 'roomId', onDelete: 'CASCADE' });
Schedule.belongsTo(Room, { foreignKey: 'roomId' });

export default Schedule;
