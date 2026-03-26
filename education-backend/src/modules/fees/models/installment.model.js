const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const Installment = sequelize.define("Installment", {
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("PENDING", "PAID"),
    defaultValue: "PENDING"
  }
}, {
  tableName: "installments"
});

module.exports = Installment;