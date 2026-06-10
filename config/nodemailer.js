import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "shaunzyy01@gmail.com",
    pass: process.env.EMAIL_PASSWORD,
  },
});

export default transporter;
