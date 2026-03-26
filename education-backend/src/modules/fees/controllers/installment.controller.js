const Installment = require("../models/installment.model");

// Create Installment Plan
exports.createInstallment = async (req, res) => {
  try {
    const data = await Installment.create(req.body);
    res.json({
      message: "Installment Created",
      data
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Student Installments
exports.getInstallments = async (req, res) => {
  try {
    const data = await Installment.findAll({
      where: { studentId: req.params.studentId }
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};