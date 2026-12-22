
const Email = require("../models/Email");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send bulk email
const sendBulkEmail = async (req, res) => {
    let emailRecord;

    try {
        const { subject, body, recipients } = req.body;

        // Validate required fields
        if (
            !subject?.trim() ||
            !body?.trim() ||
            !Array.isArray(recipients) ||
            recipients.length === 0
        ) {
            return res.status(400).json({
                message: "Subject, body, and recipients are required"
            });
        }

        // Clean recipient emails
        const cleanRecipients = recipients
            .filter(email => typeof email === "string")
            .map(email => email.trim())
            .filter(email => email !== "");

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const invalidEmails = cleanRecipients.filter(
            email => !emailRegex.test(email)
        );

        if (invalidEmails.length > 0) {
            return res.status(400).json({
                message: "Invalid email address",
                invalidEmails
            });
        }

        // Check valid recipient list
        if (cleanRecipients.length === 0) {
            return res.status(400).json({
                message: "At least one valid recipient is required"
            });
        }

        // Save email record in MongoDB
        emailRecord = await Email.create({
            subject: subject.trim(),
            body: body.trim(),
            recipients: cleanRecipients,
            status: "pending"
        });

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            bcc: cleanRecipients,
            subject: subject.trim(),
            text: body.trim()
        });

        // Update email status
        emailRecord.status = "sent";
        await emailRecord.save();

        return res.status(200).json({
            message: "Emails sent successfully",
            email: emailRecord
        });

    } catch (error) {
        console.log("Email Error:", error.message);

        // Update status if email sending fails
        if (emailRecord) {
            try {
                emailRecord.status = "failed";
                await emailRecord.save();
            } catch (dbError) {
                console.log("Database Update Error:", dbError.message);
            }
        }

        return res.status(500).json({
            message: "Failed to send emails"
        });
    }
};

module.exports = { sendBulkEmail };
