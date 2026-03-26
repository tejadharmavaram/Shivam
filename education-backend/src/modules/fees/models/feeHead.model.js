const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/sequelize");

const FeeHead = sequelize.define("FeeHead", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = FeeHead;