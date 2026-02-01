/**
 * Email service using Resend
 * Note: Only works on server-side (API routes, Server Actions)
 */

/**
 * Send email using Resend
 * @param {object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email HTML content
 * @returns {Promise<object>} Send result
 */
export async function sendEmail({ to, subject, html }) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY

  if (!RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Noche Trading <noreply@nochetrading.com>',
        to,
        subject,
        html,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Email send failed:', error)
      return { success: false, error: error.message || 'Failed to send email' }
    }

    const data = await response.json()
    return { success: true, data }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error: error.message }
  }
}

/**
 * Generate inquiry notification email HTML
 * @param {object} inquiry - Inquiry data
 * @returns {string} HTML email content
 */
export function generateInquiryEmailHtml(inquiry) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Inquiry</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #334155; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1E40AF; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 24px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 8px 8px; }
          .field { margin-bottom: 16px; }
          .label { font-weight: 600; color: #64748B; font-size: 12px; text-transform: uppercase; margin-bottom: 4px; }
          .value { color: #334155; font-size: 16px; }
          .message-box { background: #F8FAFC; padding: 16px; border-radius: 8px; margin-top: 16px; }
          .footer { text-align: center; margin-top: 24px; color: #64748B; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">New Inquiry Received</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name</div>
              <div class="value">${inquiry.name}</div>
            </div>
            <div class="field">
              <div class="label">Email</div>
              <div class="value">${inquiry.email}</div>
            </div>
            ${inquiry.phone ? `
            <div class="field">
              <div class="label">Phone</div>
              <div class="value">${inquiry.phone}</div>
            </div>
            ` : ''}
            <div class="field">
              <div class="label">Subject</div>
              <div class="value">${inquiry.subject}</div>
            </div>
            ${inquiry.product_name ? `
            <div class="field">
              <div class="label">Product</div>
              <div class="value">${inquiry.product_name}</div>
            </div>
            ` : ''}
            <div class="message-box">
              <div class="label">Message</div>
              <div class="value">${inquiry.message.replace(/\n/g, '<br>')}</div>
            </div>
          </div>
          <div class="footer">
            <p>This inquiry was submitted from the Noche Trading website.</p>
          </div>
        </div>
      </body>
    </html>
  `
}

/**
 * Generate auto-reply email HTML
 * @param {object} inquiry - Inquiry data
 * @returns {string} HTML email content
 */
export function generateAutoReplyHtml(inquiry) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank You for Your Inquiry</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #334155; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1E40AF; color: white; padding: 24px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #ffffff; padding: 24px; border: 1px solid #E2E8F0; border-top: none; border-radius: 0 0 8px 8px; }
          .footer { text-align: center; margin-top: 24px; color: #64748B; font-size: 12px; }
          .highlight { background: #DBEAFE; padding: 16px; border-radius: 8px; margin: 16px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">NOCHE TRADING</h1>
            <p style="margin: 8px 0 0 0; opacity: 0.9;">Quality Building Materials & Maritime Products</p>
          </div>
          <div class="content">
            <p>Dear ${inquiry.name},</p>
            <p>Thank you for contacting Noche Trading! We have received your inquiry and our team will get back to you within 24-48 hours.</p>
            <div class="highlight">
              <strong>Your Inquiry:</strong><br>
              <em>"${inquiry.subject}"</em>
            </div>
            <p>If you have any urgent questions, please feel free to call us directly.</p>
            <p>Best regards,<br><strong>Noche Trading Team</strong></p>
          </div>
          <div class="footer">
            <p>Noche Trading | Building Materials & Maritime Products</p>
            <p>This is an automated response. Please do not reply to this email.</p>
          </div>
        </div>
      </body>
    </html>
  `
}