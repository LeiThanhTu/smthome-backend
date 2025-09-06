import User from './User.js';
import Room from './Room.js';
import Sensor from './Sensor.js';
import Schedule from './Schedule.js';
import Device from './Device.js';

// Quan hệ User – Room
User.hasMany(Room, { foreignKey: 'userId', onDelete: 'CASCADE' });
Room.belongsTo(User, { foreignKey: 'userId' });

// Quan hệ Room – Sensor
Room.hasMany(Sensor, { foreignKey: 'roomId', onDelete: 'CASCADE' });
Sensor.belongsTo(Room, { foreignKey: 'roomId' });

// Quan hệ Room – Schedule
Room.hasMany(Schedule, { foreignKey: 'roomId', onDelete: 'CASCADE' });
Schedule.belongsTo(Room, { foreignKey: 'roomId' });

// Quan hệ Room – Device
Room.hasMany(Device, { foreignKey: 'roomId', onDelete: 'CASCADE' });
Device.belongsTo(Room, { foreignKey: 'roomId' });

export { User, Room, Sensor, Schedule, Device };
