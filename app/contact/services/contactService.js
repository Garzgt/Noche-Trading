'use server'

import { supabase } from '@/config/supabase'
import { validateContactForm, sanitizeInput } from '@/utils/validation'
import { sendEmail, generateInquiryEmailHtml, generateAutoReplyHtml } from '@/utils/email'
import { siteConfig } from '@/config/site'

/**
 * Submit contact form inquiry
 */
export async function submitContactForm(formData) {
  try {
    // Extract form data
    const data = {
      name: sanitizeInput(formData.get('name')),
      email: sanitizeInput(formData.get('email')),
      phone: sanitizeInput(formData.get('phone') || ''),
      subject: sanitizeInput(formData.get('subject')),
      message: sanitizeInput(formData.get('message')),
      product_id: formData.get('product_id') || null,
    }

    // Validate
    const { isValid, errors } = validateContactForm(data)

    if (!isValid) {
      return { success: false, errors }
    }

    // Save to database
    const { error: dbError } = await supabase
      .from('inquiries')
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
        product_id: data.product_id,
        status: 'new',
      })

    if (dbError) {
      console.error('Database error:', dbError)
      return { success: false, error: 'Failed to submit inquiry. Please try again.' }
    }

    // Send notification email to admin (optional - only if RESEND_API_KEY is set)
    if (process.env.RESEND_API_KEY) {
      try {
        await sendEmail({
          to: siteConfig.contact.email,
          subject: `New Inquiry: ${data.subject}`,
          html: generateInquiryEmailHtml(data),
        })

        // Send auto-reply to customer
        await sendEmail({
          to: data.email,
          subject: `Thank you for contacting ${siteConfig.name}`,
          html: generateAutoReplyHtml(data),
        })
      } catch (emailError) {
        console.error('Email error:', emailError)
        // Don't fail the submission if email fails
      }
    }

    return { success: true }
  } catch (error) {
    console.error('Submit error:', error)
    return { success: false, error: 'An unexpected error occurred. Please try again.' }
  }
}