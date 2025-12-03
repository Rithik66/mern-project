const nodemailer = require("nodemailer");
const admissionTemplate = require("../templates/admissionTemplate");

// ---- Hardcoded credentials (for testing only) ----
const EMAIL_USER = "sp400306@gmail.com";
const EMAIL_PASS = "dglzkflomyvczcti";  // paste app password (no spaces)
const EMAIL_TO = "sp400306@gmail.com";  // admin email (could be same as sender)

// Setup transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

const sendAdmissionMail = async (data) => {
  try {
    console.log("Incoming form data:", data);

    const htmlContent = admissionTemplate(data);

    // 1. Send main mail to admin with full details
    await transporter.sendMail({
      from: `"Admission Form" <${EMAIL_USER}>`,
      to: EMAIL_TO,
      subject: `New Admission Form from ${data.name || "Unknown"}`,
      html: htmlContent,
    });

    // 2. Optional: send confirmation mail to student
    if (data.email) {
      await transporter.sendMail({
        from: `"Admission Team" <${EMAIL_USER}>`,
        to: data.email,
        subject: "We received your admission form",
        html: `<p>Hi ${data.name || "Student"},</p>
               <p>Thank you for submitting your admission form. Our team will contact you soon.</p>
               <p>-- Admission Team</p>`
      });
    }

    return { success: true };
  } catch (error) {
    console.error("Email service error:", error);
    throw error;
  }
};

module.exports = { sendAdmissionMail };
