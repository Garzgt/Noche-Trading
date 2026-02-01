'use client'

import { useState, useRef } from 'react'
import styles from './ContactForm.module.css'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import { submitContactForm } from '../services/contactService'

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error'
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})
    setSubmitStatus(null)

    const formData = new FormData(e.target)

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setSubmitStatus('success')
        formRef.current?.reset()
      } else if (result.errors) {
        setErrors(result.errors)
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submit error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      {/* Success Message */}
      {submitStatus === 'success' && (
        <div className={styles.successMessage}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <div>
            <strong>Thank you for your message!</strong>
            <p>We'll get back to you within 24-48 hours.</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {submitStatus === 'error' && (
        <div className={styles.errorMessage}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <div>
            <strong>Something went wrong</strong>
            <p>Please try again later or contact us directly.</p>
          </div>
        </div>
      )}

      <div className={styles.row}>
        <Input
          label="Full Name"
          name="name"
          type="text"
          placeholder="John Doe"
          required
          error={errors.name}
        />
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="john@example.com"
          required
          error={errors.email}
        />
      </div>

      <div className={styles.row}>
        <Input
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="09XX XXX XXXX"
          helperText="Optional"
          error={errors.phone}
        />
        <Input
          label="Subject"
          name="subject"
          type="text"
          placeholder="Product Inquiry"
          required
          error={errors.subject}
        />
      </div>

      <Textarea
        label="Message"
        name="message"
        placeholder="Tell us about your inquiry..."
        rows={6}
        required
        error={errors.message}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={isSubmitting}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  )
}