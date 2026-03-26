const Payment = require("../models/payment.model");
const FeeStructure = require("../models/feeStructure.model");

// Create Payment Entry
exports.createPayment = async (req, res) => {
  try {
    const data = await Payment.create(req.body);
    res.json({
      message: "Payment Submitted For Approval",
      data
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve Payment
exports.approvePayment = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) {
      return res.status(404).json({ message: "Payment Not Found" });
    }
    payment.status = "APPROVED";
    await payment.save();
    const structure = await FeeStructure.findOne({
      where: { studentId: payment.studentId }
    });
    structure.paidAmount += payment.amount;
    structure.balance -= payment.amount;
    await structure.save();
    res.json({ message: "Payment Approved & Balance Updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ledger
exports.getLedger = async (req, res) => {
  try {
    const data = await Payment.findAll({
      where: { studentId: req.params.studentId }
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};