const express = require("express");
const router = express.Router();
const EmailController = require("../controller/emailController");
const { validateSchema } = require("../middleware/validate.middleware");
const EmailSchema = require("../schemas/email");

router.post(
  "/send-email",
  validateSchema(EmailSchema),
  EmailController.sendEmail
);

module.exports = router;
