// POST – send quote email
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'
import { sendQuoteEmail } from '../../../lib/email'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const { quoteId } = req.body
  const userId = session.user.id

  const quote = await prisma.quote.findFirst({
    where: { id: quoteId, userId },
    include: { client: true },
  })
  if (!quote) return res.status(404).json({ error: 'Quote not found' })

  // Update status to 'sent'
  await prisma.quote.update({
    where: { id: quoteId },
    data: { status: 'sent', sentAt: new Date() },
  })

  // Send email
  const baseUrl = process.env.NEXTAUTH_URL
  const quoteLink = `${baseUrl}/quotes/${quoteId}`
  await sendQuoteEmail(quote.client.email, quote.client.name, quoteLink)

  res.json({ success: true })
}