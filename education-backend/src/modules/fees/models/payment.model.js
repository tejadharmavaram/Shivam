const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const Payment = sequelize.define("Payment", {
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  method: {
    type: DataTypes.ENUM("OFFLINE", "QR", "BANK"),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("PENDING", "APPROVED"),
    defaultValue: "PENDING"
  }
}, {
  tableName: "payments"
});

module.exports = Payment;