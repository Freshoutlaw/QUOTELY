import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { subscriptionStatus: true, paystackSubscriptionCode: true },
  })

  res.json({
    plan: user.subscriptionStatus === 'active' ? 'Pro' : 'Free Trial',
    status: user.subscriptionStatus,
  })

  
}    