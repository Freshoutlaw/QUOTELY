// GET (list), POST (create)
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id

  if (req.method === 'GET') {
    const clients = await prisma.client.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    })
    return res.json(clients)
  }

  if (req.method === 'POST') {
    const { name, email, phone } = req.body
    try {
      const client = await prisma.client.create({
        data: { name, email, phone, userId },
      })
      return res.status(201).json(client)
    } catch (error) {
      return res.status(400).json({ error: 'Client with this email already exists' })
    }
  }

  res.status(405).end()
}