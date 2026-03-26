const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const FeeStructure = sequelize.define("FeeStructure", {
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  totalFee: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  paidAmount: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  },
  balance: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

module.exports = FeeStructure;