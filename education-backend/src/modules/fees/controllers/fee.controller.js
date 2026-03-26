const service = require("../services/fee.service");

const createPayment = async (req, res) => {
  try {
    const data = await service.createPayment(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const approvePayment = async (req, res) => {
  try {
    const data = await service.approvePayment(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getBalance = async (req, res) => {
  try {
    const balance = await service.getStudentBalance(req.params.studentId);
    res.json({ balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createPayment,
  approvePayment,
  getBalance
};