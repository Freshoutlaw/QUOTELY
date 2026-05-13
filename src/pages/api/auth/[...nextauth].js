import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import { prisma } from '../../../lib/db'
import { normalizeEmail, verifyPassword } from '../../../lib/auth'

const providers = [
  CredentialsProvider({
    name: 'Credentials',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      const email = normalizeEmail(credentials?.email)
      const password = credentials?.password || ''

      if (!email || !password) {
        throw new Error('Please enter your email and password.')
      }

      const user = await prisma.user.findUnique({
        where: { email },
      })

      if (!user?.passwordHash || !verifyPassword(password, user.passwordHash)) {
        throw new Error('Invalid email or password.')
      }

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        subscriptionStatus: user.subscriptionStatus,
      }
    },
  }),
]

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  )
}

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60,
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id
        token.name = user.name
        token.email = user.email
        token.subscriptionStatus = user.subscriptionStatus || 'trial'
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub
        session.user.name = token.name
        session.user.email = token.email
        session.user.subscriptionStatus = token.subscriptionStatus || 'trial'
      }

      return session
    },
  },
  pages: {
    signIn: '/login',
  },
}

export default NextAuth(authOptions)