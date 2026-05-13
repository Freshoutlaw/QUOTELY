import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id

  const [totalClients, quotes, sentQuotes] = await Promise.all([
    prisma.client.count({ where: { userId } }),
    prisma.quote.findMany({
      where: { userId, status: { in: ['sent', 'viewed', 'accepted'] } },
      select: { total: true, status: true },
    }),
    prisma.quote.count({ where: { userId, status: 'sent' } }),
  ])

  const totalValue = quotes.reduce((sum, q) => sum + q.total, 0)
  const acceptedValue = quotes
    .filter(q => q.status === 'accepted')
    .reduce((sum, q) => sum + q.total, 0)

  res.json({
    totalClients,
    sentQuotes,
    totalOutstanding: totalValue,
    totalAccepted: acceptedValue,
  })
}