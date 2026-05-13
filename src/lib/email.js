// Email sending (nodemailer, SendGrid, etc.)
import nodemailer from 'nodemailer'

function isEmailConfigured() {
  return Boolean(
    process.env.EMAIL_HOST &&
      process.env.EMAIL_PORT &&
      process.env.EMAIL_USER &&
      process.env.EMAIL_PASS &&
      process.env.EMAIL_FROM
  )
}

function getTransporter() {
  if (!isEmailConfigured()) return null

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

async function sendMail(mailOptions) {
  const transporter = getTransporter()

  if (!transporter) {
    console.warn(`Email transport not configured. Skipping email to ${mailOptions.to}.`)
    return { skipped: true }
  }

  return transporter.sendMail(mailOptions)
}

export async function sendQuoteEmail(to, clientName, quoteLink) {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Your Quote from SmallBiz CRM',
    html: `
      <h1>Hello ${clientName},</h1>
      <p>You have received a quote. Click the link below to view it:</p>
      <a href="${quoteLink}">${quoteLink}</a>
      <p>Thank you for your business!</p>
    `,
  }

  await sendMail(mailOptions)
}

export async function sendReminderEmail(to, clientName, quoteId) {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
  const quoteLink = `${baseUrl}/quotes/${quoteId}`

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Friendly reminder about your quote',
    html: `
      <h1>Hello ${clientName},</h1>
      <p>Just a quick reminder that your quote is still waiting for your review.</p>
      <p>You can open it here:</p>
      <a href="${quoteLink}">${quoteLink}</a>
      <p>If you have any questions, simply reply to this email.</p>
    `,
  }

  await sendMail(mailOptions)
}

export async function sendPasswordResetEmail(to, name, resetLink) {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Reset your Quotely password',
    html: `
      <h1>Hello ${name || 'there'},</h1>
      <p>We received a request to reset your password.</p>
      <p>Use the secure link below to set a new password:</p>
      <p><a href="${resetLink}">${resetLink}</a></p>
      <p>This link expires in 1 hour. If you didn’t request this, you can ignore this email.</p>
    `,
  }

  await sendMail(mailOptions)
}