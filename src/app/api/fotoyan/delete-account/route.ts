import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || "smtp.zoho.com",
    port: Number(process.env.ZOHO_SMTP_PORT) || 465,
    secure: true, // true for port 465 (SSL)
    auth: {
      user: process.env.ZOHO_SMTP_USER,
      pass: process.env.ZOHO_SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: true,
    },
  });
}

function getAdminEmailHtml(email: string, reason: string, submittedAt: string) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Account Deletion Request</title>
</head>
<body style="margin:0;padding:0;background:#F5F5F7;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F7;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#181B25 0%,#8C71F6 100%);border-radius:16px 16px 0 0;padding:40px 40px 32px;text-align:center;">
              <p style="margin:0 0 4px;font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">Fotoyan</p>
              <p style="margin:0;font-size:13px;color:#C6BDFA;font-weight:300;">AI Photo Editor & Creator</p>
              <div style="margin:24px auto 0;width:48px;height:4px;background:#C6BDFA;border-radius:2px;opacity:0.7;"></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:40px;">
              <p style="margin:0 0 24px;font-size:16px;color:#535862;font-weight:300;line-height:1.6;">
                A user has submitted a request to permanently delete their Fotoyan account. Please review the details below and process the deletion within <strong style="color:#181B25;font-weight:600;">7 business days</strong>.
              </p>

              <!-- Details Card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F7;border-radius:12px;overflow:hidden;margin-bottom:24px;">
                <tr>
                  <td style="padding:20px 24px;border-bottom:1px solid #ECECEE;">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#717680;font-weight:500;">Account Email</p>
                    <p style="margin:0;font-size:16px;color:#181B25;font-weight:600;">${email}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 24px;border-bottom:1px solid #ECECEE;">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#717680;font-weight:500;">Reason for Deletion</p>
                    <p style="margin:0;font-size:15px;color:#181B25;font-weight:400;">${reason}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#717680;font-weight:500;">Request Submitted At</p>
                    <p style="margin:0;font-size:15px;color:#181B25;font-weight:400;">${submittedAt}</p>
                  </td>
                </tr>
              </table>

              <!-- Action Required -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#F0EDFE;border:1px solid #C6BDFA;border-radius:12px;margin-bottom:32px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#181B25;">📋 Action Required</p>
                    <ul style="margin:0;padding-left:20px;color:#535862;font-size:14px;line-height:1.8;font-weight:300;">
                      <li>Delete the user's account and profile data</li>
                      <li>Remove all uploaded images and media files</li>
                      <li>Purge AI prompts and generated outputs</li>
                      <li>Clear app preferences and settings</li>
                      <li>Process any pending subscription cancellation</li>
                    </ul>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13px;color:#717680;font-weight:300;">
                This is an automated notification from the Fotoyan account deletion system. Please do not reply to this email. Contact the development team if you have any questions.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#181B25;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
              <p style="margin:0 0 4px;font-size:13px;color:#C6BDFA;font-weight:300;">Fotoyan - AI Photo Editor & Creator</p>
              <p style="margin:0;font-size:12px;color:#717680;font-weight:300;">
                © ${new Date().getFullYear()} HNV Technolabs. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

function getUserConfirmationHtml(email: string, submittedAt: string) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Account Deletion Request Received</title>
</head>
<body style="margin:0;padding:0;background:#F5F5F7;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F7;padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#181B25 0%,#8C71F6 100%);border-radius:16px 16px 0 0;padding:40px 40px 32px;text-align:center;">
              <p style="margin:0 0 4px;font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">Fotoyan</p>
              <p style="margin:0;font-size:13px;color:#C6BDFA;font-weight:300;">AI Photo Editor & Creator</p>
              <div style="margin:24px auto 0;width:48px;height:4px;background:#C6BDFA;border-radius:2px;opacity:0.7;"></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:40px;">

              <!-- Checkmark Icon -->
              <div style="text-align:center;margin-bottom:28px;">
                <div style="display:inline-block;width:64px;height:64px;background:#F0EDFE;border-radius:50%;line-height:64px;text-align:center;font-size:28px;">✓</div>
              </div>

              <h1 style="margin:0 0 12px;text-align:center;font-size:24px;font-weight:700;color:#181B25;letter-spacing:-0.5px;">Request Received Successfully</h1>
              <p style="margin:0 0 28px;text-align:center;font-size:15px;color:#535862;font-weight:300;line-height:1.6;">
                We have received your account deletion request. Our support team will process it within <strong style="color:#181B25;font-weight:600;">7 business days</strong>.
              </p>

              <!-- Details Card -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F7;border-radius:12px;overflow:hidden;margin-bottom:28px;">
                <tr>
                  <td style="padding:16px 24px;border-bottom:1px solid #ECECEE;">
                    <p style="margin:0 0 2px;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#717680;font-weight:500;">Account Email</p>
                    <p style="margin:0;font-size:15px;color:#181B25;font-weight:500;">${email}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 24px;">
                    <p style="margin:0 0 2px;font-size:11px;text-transform:uppercase;letter-spacing:0.8px;color:#717680;font-weight:500;">Request Date</p>
                    <p style="margin:0;font-size:15px;color:#181B25;font-weight:400;">${submittedAt}</p>
                  </td>
                </tr>
              </table>

              <!-- What Happens Next -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#F0EDFE;border:1px solid #C6BDFA;border-radius:12px;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 12px;font-size:14px;font-weight:600;color:#181B25;">What happens next?</p>
                    <ul style="margin:0;padding-left:20px;color:#535862;font-size:14px;line-height:1.9;font-weight:300;">
                      <li>Our team will review your request</li>
                      <li>Your account and all data will be permanently deleted</li>
                      <li>You will receive a final confirmation email once completed</li>
                      <li>This process typically takes up to 7 business days</li>
                    </ul>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 8px;font-size:14px;color:#535862;font-weight:300;line-height:1.6;text-align:center;">
                Changed your mind? You can contact us at 
                <a href="mailto:support@hnvtechnolabs.com" style="color:#8C71F6;text-decoration:none;font-weight:500;">support@hnvtechnolabs.com</a>
                <br>before the deletion is processed to cancel this request.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#181B25;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
              <p style="margin:0 0 4px;font-size:13px;color:#C6BDFA;font-weight:300;">Fotoyan - AI Photo Editor & Creator</p>
              <p style="margin:0;font-size:12px;color:#717680;font-weight:300;">
                © ${new Date().getFullYear()} HNV Technolabs. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, reason, description } = body as {
      email: string;
      reason: string;
      description?: string;
    };

    if (!email || !reason) {
      return NextResponse.json(
        { success: false, message: "Email and reason are required." },
        { status: 400 }
      );
    }

    const reasonText =
      reason === "Other" && description?.trim() ? description : reason;

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "long",
      timeStyle: "short",
    });

    const fromAddress =
      process.env.ZOHO_SMTP_FROM || "Fotoyan Support <support@hnvtechnolabs.com>";
    const adminEmail =
      process.env.ZOHO_SMTP_ADMIN || "support@hnvtechnolabs.com";

    const transporter = createTransporter();

    // 1. Email to Admin
    await transporter.sendMail({
      from: fromAddress,
      to: adminEmail,
      subject: `[Fotoyan] Account Deletion Request - ${email}`,
      html: getAdminEmailHtml(email, reasonText, submittedAt),
    });

    // 2. Confirmation email to user
    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: "Your Fotoyan Account Deletion Request Has Been Received",
      html: getUserConfirmationHtml(email, submittedAt),
    });

    return NextResponse.json({
      success: true,
      message: "Your deletion request has been submitted successfully.",
    });
  } catch (error) {
    console.error("[DELETE ACCOUNT API ERROR]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
