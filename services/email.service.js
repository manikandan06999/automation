// import nodemailer from "nodemailer";
// import "dotenv/config";

// const transporter = nodemailer.createTransport({
//   host: "smtp.zoho.in",
//   port: 587,
//   secure: false,
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// });

// /**
//  * Send APK download link to user
//  */
// export async function sendApkMail(email, appName) {
//   return transporter.sendMail({
//     from: `"App Builder" <${process.env.SMTP_USER}>`,
//     to: email,
//     subject: `🎉 Your ${appName} APK is Ready`,
//     html: `
//       <h2>Hello 👋</h2>
//       <p>Your Android APK for <b>${appName}</b> has been successfully generated.</p>
//       <p>Click the button below to download:</p>

//       <p>
//         <a href="" 
//            style="padding:10px 15px;
//                   background:#4CAF50;
//                   color:white;
//                   text-decoration:none;
//                   border-radius:5px;"
//            target="_blank">
//           ⬇ Download APK
//         </a>
//       </p>

//       <br/>
//       <p>Thank you for using our platform.</p>
//     `,
//   });
// }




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
 * Send email with MULTIPLE APK download links
 */
export async function sendApkMail(email, appName, apks) {
  if (!apks || !apks.length) {
    throw new Error("No APK links to send");
  }

  const buttonsHtml = apks
    .map(
      (apk) => `
      <p>
        <b>${apk.project}</b><br/>
        <a href="${apk.apkUrl}"
           style="
             padding:12px 18px;
             background:#4CAF50;
             color:white;
             text-decoration:none;
             border-radius:6px;
             display:inline-block;
             margin-top:6px;
           "
           target="_blank">
          ⬇ Download APK
        </a>
      </p>
    `
    )
    .join("");
const linksHtml = apks
  .map(
    (apk) => `
      <p>
        <b>${apk.project}</b>:<br/>
        <a href="${apk.apkUrl}" target="_blank">
          ${apk.apkUrl}
        </a>
      </p>
    `
  )
  .join("");

  return transporter.sendMail({
    from: `"App Builder" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `🎉 ${appName} APKs are Ready`,
    html: `
      <h2>Hello 👋</h2>
      <p>Your <b>${appName}</b> applications are ready.</p>
      ${buttonsHtml}
      <br/>
      <p>If any button does not work, copy the link below.</p>
      ${linksHtml}
      <p>Thank you for using our platform.</p>
    `,
  });
}
