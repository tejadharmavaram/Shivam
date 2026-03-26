const express = require("express");
const router = express.Router();

const feeHeadController = require("../controllers/feeHead.controller");
const feeStructureController = require("../controllers/feeStructure.controller");
const paymentController = require("../controllers/payment.controller");
const installmentController = require("../controllers/installment.controller");
const reportController = require("../controllers/report.controller");
const dashboardController = require("../controllers/dashboard.controller");




// Fee Head
router.post("/head", feeHeadController.createFeeHead);
router.get("/head", feeHeadController.getFeeHeads);

// Fee Structure
router.post("/structure", feeStructureController.createStructure);
router.get("/structure", feeStructureController.getStructure);

// Payment
router.post("/payment", paymentController.createPayment);
router.put("/payment/approve/:id", paymentController.approvePayment);
router.get("/ledger/:studentId", paymentController.getLedger);

// Installment
router.post("/installment", installmentController.createInstallment);
router.get("/installment/:studentId", installmentController.getInstallments);

// Reports
router.get("/defaulters/balance", reportController.getBalanceDefaulters);
router.get("/defaulters/installment", reportController.getOverdueInstallments);

// Dashboard
router.get("/dashboard", dashboardController.getDashboardStats);

module.exports = router;