import { getUserByEmail, saveLogin, toSessionUser } from '@utils/users/users'
import { NextApiRequest, NextApiResponse } from 'next'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import { getIronSession } from 'iron-session'
import { sessionOptions } from '@models/session'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { email, password } = req.body

  const user = await getUserByEmail(email)

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json('Email or password is incorrect.')
  }

  const sessionId = randomUUID()

  // We log IPs for website account logins for security.
  const forwarded = req.headers['x-forwarded-for']?.toString().split(',')[0].trim()
  const userIp = forwarded || req.socket.remoteAddress || ''
  console.log('userIp', userIp) // TODO: Test this

  await saveLogin(user.id, sessionId, userIp)

  const session = await getIronSession(req, res, sessionOptions)
  session.user = toSessionUser(user)
  session.sessionId = sessionId

  await session.save()
  return res.json(session.user)
}

export default handler
