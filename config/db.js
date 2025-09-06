// config/db.js
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('smarthome', 'postgres', '123456', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false, // bật log SQL nếu cần
});

export default sequelize;
