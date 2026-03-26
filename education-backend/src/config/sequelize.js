const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "education_db",
  "edu",
  "edu123",
  {
    host: "localhost",
    dialect: "mysql",
    logging: false
  }
);

module.exports = sequelize;