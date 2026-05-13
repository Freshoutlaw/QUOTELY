// GET, PUT, DELETE
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  const { id } = req.query

  // Public access for viewing quote (no session required for GET)
  if (req.method === 'GET') {
    const quote = await prisma.quote.findUnique({
      where: { id },
      include: { client: true },
    })
    if (!quote) return res.status(404).json({ error: 'Quote not found' })
    return res.json(quote)
  }

  // All other methods require authentication
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id
  const quote = await prisma.quote.findFirst({ where: { id, userId } })
  if (!quote) return res.status(404).json({ error: 'Quote not found' })

  if (req.method === 'PUT') {
    const { clientId, items, status } = req.body
    const total = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
    const updated = await prisma.quote.update({
      where: { id },
      data: { clientId, items, total, status },
    })
    return res.json(updated)
  }

  if (req.method === 'PATCH') {
    const { status } = req.body
    let data = { status }
    if (status === 'sent') data.sentAt = new Date()
    if (status === 'viewed') data.viewedAt = new Date()
    if (status === 'accepted') data.acceptedAt = new Date()
    if (status === 'rejected') data.rejectedAt = new Date()

    const updated = await prisma.quote.update({
      where: { id },
      data,
    })
    return res.json(updated)
  }

  if (req.method === 'DELETE') {
    await prisma.quote.delete({ where: { id } })
    return res.status(204).end()
  }

  res.status(405).end()
}