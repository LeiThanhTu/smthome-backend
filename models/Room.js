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
    },
    {
        tableName: 'rooms',
        timestamps: true, // sẽ có createdAt, updatedAt
    }
);

export default Room;
