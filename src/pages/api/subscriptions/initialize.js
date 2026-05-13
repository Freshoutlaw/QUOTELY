// POST – create Paystack subscription
import { getSession } from 'next-auth/react'
import { prisma } from '../../../lib/db'
import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const session = await getSession({ req })
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const userId = session.user.id
  const user = await prisma.user.findUnique({ where: { id: userId } })

  // Check if user already has a Paystack customer code; if not, create one.
  let customerCode = user.paystackCustomerCode
  if (!customerCode) {
    // Create customer on Paystack
    const customerRes = await axios.post(
      'https://api.paystack.co/customer',
      { email: user.email, first_name: user.name },
      { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
    )
    customerCode = customerRes.data.data.customer_code
    await prisma.user.update({
      where: { id: userId },
      data: { paystackCustomerCode: customerCode },
    })
  }

  // Initialize transaction for subscription (using plan code from env)
  const initializeRes = await axios.post(
    'https://api.paystack.co/transaction/initialize',
    {
      email: user.email,
      amount: process.env.PAYSTACK_PLAN_AMOUNT, // in kobo
      plan: process.env.PAYSTACK_PLAN_CODE,
      callback_url: `${process.env.NEXTAUTH_URL}/settings`,
    },
    { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } }
  )

  res.json({ authorizationUrl: initializeRes.data.data.authorization_url })
}