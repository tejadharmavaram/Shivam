const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const FeeLedger = sequelize.define("FeeLedger", {
  student_id: DataTypes.INTEGER,
  type: DataTypes.ENUM("DEBIT","CREDIT"),
  amount: DataTypes.FLOAT,
  payment_mode: DataTypes.STRING,
  remarks: DataTypes.STRING
});

module.exports = FeeLedger;