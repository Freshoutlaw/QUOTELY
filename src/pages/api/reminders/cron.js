// Endpoint called by cron-job.org
import { prisma } from '../../../lib/db'
import { sendReminderEmail } from '../../../lib/email'

export default async function handler(req, res) {
  // Simple auth via query param
  if (req.query.secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  // Find quotes that are 'sent' and older than 3 days, and no reminder sent yet
  const threeDaysAgo = new Date()
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3)

  const quotes = await prisma.quote.findMany({
    where: {
      status: 'sent',
      sentAt: { lte: threeDaysAgo },
      reminderSentAt: null,
    },
    include: { client: true, user: true },
  })

  for (const quote of quotes) {
    await sendReminderEmail(quote.client.email, quote.client.name, quote.id, quote.user)
    await prisma.quote.update({
      where: { id: quote.id },
      data: { reminderSentAt: new Date() },
    })
  }

  res.json({ processed: quotes.length })
}