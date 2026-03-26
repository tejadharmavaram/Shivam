const FeeStructure = require("../models/feeStructure.model");

exports.createStructure = async (req, res) => {
  try {
    const { studentId, totalFee } = req.body;

    const data = await FeeStructure.create({
      studentId,
      totalFee,
      balance: totalFee
    });

    res.json(data);

  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};

exports.getStructure = async (req, res) => {
  try {
    const data = await FeeStructure.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};