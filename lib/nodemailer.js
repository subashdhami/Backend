const nodemailer = require("nodemailer");
const { SMTP_USER } = require("../config/env");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: SMTP_USER,
    pass: "SMTP_PASS",
  },
});

const sendMail = async ({ to, subject, html }) => {
  try {
    const result = await transporter.sendMail({
      to: to,
      subject: subject,
      html: html,
    });
    console.log("mail send");
  } catch (error) {
    throw new Error(`error sending mail`);
  }
};
module.exports = sendMail;
