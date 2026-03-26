const Student = require("../models/student.model");

exports.createStudent = async (req, res) => {
  try {
    const data = await Student.create(req.body);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const data = await Student.findAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    await Student.update(req.body, {
      where: { id: req.params.id }
    });
    res.json({ message: "Student Updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await Student.destroy({
      where: { id: req.params.id }
    });
    res.json({ message: "Student Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};