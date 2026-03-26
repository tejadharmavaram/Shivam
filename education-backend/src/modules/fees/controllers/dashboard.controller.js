const FeeStructure = require("../models/feeStructure.model");
const Payment = require("../models/payment.model");
const { Sequelize } = require("sequelize");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await FeeStructure.count();

    const feeData = await FeeStructure.findAll({
      attributes: [
        [Sequelize.fn("SUM", Sequelize.col("totalFee")), "totalFee"],
        [Sequelize.fn("SUM", Sequelize.col("paidAmount")), "totalPaid"],
        [Sequelize.fn("SUM", Sequelize.col("balance")), "totalBalance"]
      ]
    });

    const pendingPayments = await Payment.count({
      where: { status: "PENDING" }
    });

    res.json({
      totalStudents,
      totalFee: feeData[0].dataValues.totalFee || 0,
      totalPaid: feeData[0].dataValues.totalPaid || 0,
      totalBalance: feeData[0].dataValues.totalBalance || 0,
      pendingPayments
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};