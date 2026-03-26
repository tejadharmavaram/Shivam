const FeeHead = require("../models/feeHead.model");

exports.createFeeHead = async (req, res) => {
  try {
    const data = await FeeHead.create(req.body);
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};

exports.getFeeHeads = async (req, res) => {
  try {
    const data = await FeeHead.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message
    });
  }
};