const FeePayment = require("../models/feePayment.model");
const FeeLedger = require("../models/feeLedger.model");

exports.createPayment = async (data) => {
   return await FeePayment.create(data);
};

exports.approvePayment = async (id) => {

   const payment = await FeePayment.findByPk(id);

   payment.status = "APPROVED";
   await payment.save();

   await FeeLedger.create({
      student_id: payment.student_id,
      type: "CREDIT",
      amount: payment.amount,
      payment_mode: payment.payment_mode,
      remarks: "Fee Payment"
   });

   return payment;
};

exports.getStudentBalance = async (studentId) => {

   const debits = await FeeLedger.sum("amount",{
      where:{ student_id: studentId, type:"DEBIT"}
   });

   const credits = await FeeLedger.sum("amount",{
      where:{ student_id: studentId, type:"CREDIT"}
   });

   return (debits || 0) - (credits || 0);
};