const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    orderNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subtotal: {
        type: DataTypes.DOUBLE,
        allowNull: false
    },
    tax: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    shipping: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    discount: {
        type: DataTypes.DOUBLE,
        defaultValue: 0
    },
    total: {
        type: DataTypes.DOUBLE,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled'),
        defaultValue: 'pending'
    },
    paymentMethod: {
        type: DataTypes.STRING
    },
    shippingAddress: {
        type: DataTypes.TEXT
    }
}, {
    timestamps: true
});

module.exports = Order;
