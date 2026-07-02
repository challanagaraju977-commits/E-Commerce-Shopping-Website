const { Sequelize } = require('sequelize');
const path = require('path');
const fs = require('fs');

// Ensure storage folder exists
const dbStorage = process.env.DB_STORAGE || './data/electrohub.sqlite';
const dbFolder = path.dirname(path.resolve(__dirname, '..', dbStorage));
if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
}

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.resolve(__dirname, '..', dbStorage),
    logging: false
});

module.exports = sequelize;
