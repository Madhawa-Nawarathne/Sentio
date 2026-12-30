const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Sends a 6-digit email verification code to the user.
 * @param {string} toEmail - Recipient email address
 * @param {string} code - 6-digit verification code
 */
async function sendVerificationCode(toEmail, code) {

  const mailOptions = {
    from: `"Sentio" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: 'Your Sentio Verification Code',

    html: `
      <div style="
        font-family: 'Segoe UI', Arial, sans-serif;
        max-width: 500px;
        margin: auto;
        background-color: #f3f9f9;
        border: 1px solid #d9e8e8;
        border-radius: 14px;
        overflow: hidden;
      ">
        <div style="
          background-color: #080f12;
          padding: 24px 30px;
          text-align: center;
          border-bottom: 3px solid #5bc3c0;
        ">
          <div style="
            display: inline-block;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: 3px;
            color: #f4f7f8;
          ">
            <span style="color: #5bc3c0;">S</span>ENTIO
          </div>
        </div>

        <div style="
          background-color: #ffffff;
          padding: 30px;
          color: #0f1f22;
        ">
          <h2 style="
            margin-top: 0;
            text-align: center;
            color: #080f12;
            font-size: 20px;
          ">
            Verify Your Email
          </h2>

          <p style="font-size: 14px; line-height: 1.6; color: #506669;">
            Thank you for registering with Sentio. Enter the 6-digit verification code below to activate your account:
          </p>

          <div style="
            text-align: center;
            margin: 24px 0;
            padding: 16px;
            background-color: #080f12;
            border-radius: 10px;
          ">
            <span style="
              font-size: 32px;
              font-weight: bold;
              letter-spacing: 8px;
              color: #5bc3c0;
            ">
              ${code}
            </span>
          </div>

          <p style="font-size: 13px; color: #506669; margin-bottom: 6px;">
            This code will expire in <strong>10 minutes</strong>.
          </p>

          <p style="font-size: 13px; color: #889fa1; margin-top: 12px;">
            If you did not create a Sentio account, you can safely ignore this email.
          </p>
        </div>

        <div style="
          padding: 14px 30px;
          text-align: center;
          color: #506669;
          font-size: 12px;
          background-color: #f3f9f9;
          border-top: 1px solid #d9e8e8;
        ">
          Sentio AI Wellness Platform
        </div>
      </div>
    `
  };

  await transporter.sendMail(mailOptions);
}

module.exports = {
  sendVerificationCode
};