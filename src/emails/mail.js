const nodemailer = require("nodemailer");
const config = require("config");
const ejs = require('ejs');
const transporter = nodemailer.createTransport({
  host: config.get("mail.mailHost"),
  port: config.get("mail.mailPort"),
  secure: config.get("mail.mailSecure"),
  auth: {
    user: config.get("mail.mailUser"),
    pass: config.get("mail.mailPass"),
  },
});

module.exports = async (template,payload) => {
    const html=await ejs.renderFile(template,{payload:payload})
    const info = await transporter.sendMail({
    from: config.get("mail.mailFrom"), // sender address
    to: payload.email,
    subject: payload.subject,
    // subject: "Hello ✔",
    html:html, // HTML body
  });
};
