const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const Student = sequelize.define("Student", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  className: {
    type: DataTypes.STRING
  },
  mobile: {
    type: DataTypes.STRING
  },
  admissionNo: {
    type: DataTypes.STRING,
    unique: true
  }
}, {
  tableName: "students"
});

module.exports = Student;