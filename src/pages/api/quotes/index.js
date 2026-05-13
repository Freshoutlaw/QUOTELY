// GET (list), POST (create)
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id

  if (req.method === 'GET') {
    const quotes = await prisma.quote.findMany({
      where: { userId },
      include: { client: true },
      orderBy: { createdAt: 'desc' },
    })
    return res.json(quotes)
  }

  if (req.method === 'POST') {
    const { clientId, items } = req.body
    // Calculate total
    const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0)

    const quote = await prisma.quote.create({
      data: {
        userId,
        clientId,
        items,
        total,
        status: 'draft',
      },
    })
    return res.status(201).json(quote)
  }

  res.status(405).end()
}