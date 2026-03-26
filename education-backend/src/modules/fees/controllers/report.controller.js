const FeeStructure = require("../models/feeStructure.model");
const Installment = require("../models/installment.model");
const { Op } = require("sequelize");

// Balance Defaulters
exports.getBalanceDefaulters = async (req, res) => {
  try {
    const data = await FeeStructure.findAll({
      where: {
        balance: {
          [Op.gt]: 0
        }
      }
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Overdue Installments
exports.getOverdueInstallments = async (req, res) => {
  try {
    const data = await Installment.findAll({
      where: {
        status: "PENDING",
        dueDate: {
          [Op.lt]: new Date()
        }
      }
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};