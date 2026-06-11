import User from '../models/User.js';
import { sendEmail } from '../utils/emailService.js';

// @desc    Send broadcast to all verified NGOs
// @route   POST /api/broadcast
// @access  Private
export const sendBroadcast = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Get all verified NGOs
    const ngos = await User.find({
      role: 'ngo',
      isVerified: true,
    }).select('email name');

    // Send email to each NGO
    const emailPromises = ngos.map((ngo) => {
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Platform Broadcast</h2>
          <p>Hello <strong>${ngo.name}</strong>,</p>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0;">${message}</p>
          </div>
          <p>This is an important announcement from the CollabForGood platform.</p>
          <a href="${process.env.CLIENT_URL}/login" style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
            Login to Platform
          </a>
          <p style="margin-top: 30px; color: #666; font-size: 12px;">
            This is an automated email from CollabForGood NGO Platform.
          </p>
        </div>
      `;

      return sendEmail({
        to: ngo.email,
        subject: 'Platform Broadcast - CollabForGood',
        html,
      });
    });

    await Promise.all(emailPromises);

    res.status(200).json({
      success: true,
      message: `Broadcast sent to ${ngos.length} NGOs`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
