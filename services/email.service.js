import nodemailer from "nodemailer";
import "dotenv/config";

const transporter = nodemailer.createTransport({
  host: "smtp.zoho.in",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Send APK download link to user
 */
export async function sendApkMail(email, appName) {
  return transporter.sendMail({
    from: `"App Builder" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `🎉 Your ${appName} APK is Ready`,
    html: `
      <h2>Hello 👋</h2>
      <p>Your Android APK for <b>${appName}</b> has been successfully generated.</p>
      <p>Click the button below to download:</p>

      <p>
        <a href="" 
           style="padding:10px 15px;
                  background:#4CAF50;
                  color:white;
                  text-decoration:none;
                  border-radius:5px;"
           target="_blank">
          ⬇ Download APK
        </a>
      </p>

      <br/>
      <p>Thank you for using our platform.</p>
    `,
  });
}
