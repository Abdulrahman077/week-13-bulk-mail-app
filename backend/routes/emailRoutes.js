
const express = require("express");
const router = express.Router();

const { sendBulkEmail } = require("../controllers/emailController");

// Send bulk email
router.post("/send", sendBulkEmail);

module.exports = router;
