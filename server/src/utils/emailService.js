import nodemailer from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: process.env.EMAIL_PORT === '465',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: options.to,
      subject: options.subject,
      html: options.html,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
};

export const sendExchangeRequestEmail = async (to, requesterName, resourceName, ngoName) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">New Exchange Request</h2>
      <p>Hello,</p>
      <p>You have received a new exchange request from <strong>${requesterName}</strong>.</p>
      <p><strong>Resource:</strong> ${resourceName}</p>
      <p><strong>From NGO:</strong> ${ngoName}</p>
      <p>Please log in to your account to review and respond to this request.</p>
      <a href="${process.env.CLIENT_URL}/exchange-requests" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
        View Request
      </a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        This is an automated email from CollabForGood NGO Platform.
      </p>
    </div>
  `;

  return await sendEmail({
    to,
    subject: 'New Exchange Request - CollabForGood',
    html,
  });
};

export const sendRequestAcceptedEmail = async (to, resourceName, providerName) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">Exchange Request Accepted!</h2>
      <p>Hello,</p>
      <p>Great news! Your request for <strong>${resourceName}</strong> has been accepted by <strong>${providerName}</strong>.</p>
      <p>Please log in to your account to coordinate the pickup/delivery details.</p>
      <a href="${process.env.CLIENT_URL}/exchange-requests" style="display: inline-block; padding: 10px 20px; background-color: #16a34a; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
        View Details
      </a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        This is an automated email from CollabForGood NGO Platform.
      </p>
    </div>
  `;

  return await sendEmail({
    to,
    subject: 'Exchange Request Accepted - CollabForGood',
    html,
  });
};

export const sendRequestRejectedEmail = async (to, resourceName, providerName, reason) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #dc2626;">Exchange Request Rejected</h2>
      <p>Hello,</p>
      <p>Your request for <strong>${resourceName}</strong> has been declined by <strong>${providerName}</strong>.</p>
      ${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ''}
      <p>Please feel free to browse other available resources on the platform.</p>
      <a href="${process.env.CLIENT_URL}/browse-resources" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
        Browse Resources
      </a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        This is an automated email from CollabForGood NGO Platform.
      </p>
    </div>
  `;

  return await sendEmail({
    to,
    subject: 'Exchange Request Rejected - CollabForGood',
    html,
  });
};

export const sendVerificationEmail = async (to, ngoName) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">NGO Registration Submitted</h2>
      <p>Hello,</p>
      <p>Thank you for registering <strong>${ngoName}</strong> on CollabForGood.</p>
      <p>Your registration is currently under review. Our team will verify your documents and approve your account within 2-3 business days.</p>
      <p>You will receive another email once your account has been verified.</p>
      <a href="${process.env.CLIENT_URL}/pending-verification" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
        Check Status
      </a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        This is an automated email from CollabForGood NGO Platform.
      </p>
    </div>
  `;

  return await sendEmail({
    to,
    subject: 'NGO Registration Submitted - CollabForGood',
    html,
  });
};

export const sendNGOApprovedEmail = async (to, ngoName) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #16a34a;">NGO Account Approved!</h2>
      <p>Hello,</p>
      <p>Congratulations! Your NGO account for <strong>${ngoName}</strong> has been approved and verified.</p>
      <p>You can now start listing resources, browsing available items, and connecting with other NGOs on the platform.</p>
      <a href="${process.env.CLIENT_URL}/login" style="display: inline-block; padding: 10px 20px; background-color: #16a34a; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
        Login to Get Started
      </a>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        This is an automated email from CollabForGood NGO Platform.
      </p>
    </div>
  `;

  return await sendEmail({
    to,
    subject: 'NGO Account Approved - CollabForGood',
    html,
  });
};
