// GET, PUT, DELETE
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id
  const { id } = req.query

  // Verify client belongs to user
  const client = await prisma.client.findFirst({
    where: { id, userId },
  })
  if (!client) return res.status(404).json({ error: 'Client not found' })

  if (req.method === 'GET') {
    return res.json(client)
  }

  if (req.method === 'PUT') {
    const { name, email, phone } = req.body
    const updated = await prisma.client.update({
      where: { id },
      data: { name, email, phone },
    })
    return res.json(updated)
  }

  if (req.method === 'DELETE') {
    await prisma.client.delete({ where: { id } })
    return res.status(204).end()
  }

  res.status(405).end()
}