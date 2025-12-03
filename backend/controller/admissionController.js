const { sendAdmissionMail } = require("../services/emailService");

const handleAdmission = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const result = await sendAdmissionMail(req.body);
    console.log("Mail result:", result);
    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Controller error:", error);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
};

module.exports = { handleAdmission };
