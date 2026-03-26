const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const FeePayment = sequelize.define("FeePayment", {
  student_id: DataTypes.INTEGER,
  amount: DataTypes.FLOAT,
  payment_mode: DataTypes.ENUM("OFFLINE","QR","BANK"),
  reference_no: DataTypes.STRING,
  status: {
    type: DataTypes.ENUM("PENDING","APPROVED"),
    defaultValue: "PENDING"
  }
});

module.exports = FeePayment;
