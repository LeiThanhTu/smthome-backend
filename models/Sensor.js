// models/Sensor.js
import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Room from './Room.js';

const Sensor = sequelize.define(
    'Sensor',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        type: {
            type: DataTypes.STRING, // vd: temperature, humidity, motion
            allowNull: false,
        },
        value: {
            type: DataTypes.STRING, // giá trị đọc được từ sensor
            allowNull: true,
        },
    },
    {
        tableName: 'sensors',
        timestamps: true,
    }
);

// Mỗi Sensor thuộc về 1 Room
Room.hasMany(Sensor, { foreignKey: 'roomId', onDelete: 'CASCADE' });
Sensor.belongsTo(Room, { foreignKey: 'roomId' });

export default Sensor;
