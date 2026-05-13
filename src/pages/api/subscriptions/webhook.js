// POST – handle Paystack events
import { prisma } from '../../../lib/db'
import crypto from 'crypto'

export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  // Verify webhook signature
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
    .update(JSON.stringify(req.body))
    .digest('hex')
  if (hash !== req.headers['x-paystack-signature']) {
    return res.status(401).json({ error: 'Invalid signature' })
  }

  const event = req.body
  switch (event.event) {
    case 'charge.success':
      // Subscription activated
      const { customer, plan, subscription_code } = event.data
      await prisma.user.update({
        where: { email: customer.email },
        data: {
          subscriptionStatus: 'active',
          paystackSubscriptionCode: subscription_code,
        },
      })
      break
    case 'subscription.disable':
      // Handle cancellation
      break
  }

  res.status(200).end()
}