import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Room from './Room.js'; // nếu bạn có quản lý phòng

const Device = sequelize.define('Device', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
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
    status: {
        type: DataTypes.ENUM('ON', 'OFF'),
        defaultValue: 'OFF', // mặc định tắt
    },
    roomId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Room,
            key: 'id',
        },
    },
}, {
    tableName: 'devices',
    timestamps: true,
});



export default Device;
