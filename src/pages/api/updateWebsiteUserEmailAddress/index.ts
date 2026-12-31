import { NextApiRequest, NextApiResponse } from 'next'
import { handleManipulate } from '@utils/api/apiHandler'
import { getIronSession } from 'iron-session'
import { sessionOptions } from '@models/session'
import { getUserByEmail } from '@utils/users/users'
import bcrypt from 'bcryptjs'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { newEmail, password, queryAccountId } = req.body

  const session = await getIronSession(req, res, sessionOptions)
  if (!session.user || !session.sessionId) return res.status(403).json('Forbidden')

  const user = await getUserByEmail(session.user.emailAddress)
  if (!user || !(await bcrypt.compare(password, user.password))) {
    // A 403 would log them out, so send a 401
    return res.status(401).json('Password is incorrect.')
  }

  if (await getUserByEmail(newEmail)) return res.status(409).json('That email is taken.')

  if (user.id !== queryAccountId) return res.status(403).json('Forbidden')

  const now = new Date().toISOString()
  const query = `UPDATE users SET emailAddress = ?, dateModified = ? WHERE id = ? 
    AND session = ? AND NOT EXISTS (SELECT emailAddress FROM users WHERE emailAddress = ?)`

  await handleManipulate('website', query, res, [newEmail, now, user.id, session.sessionId, newEmail])

  if (res.statusCode === 500 && res.statusMessage.includes('No rows affected')) {
    return res.status(403).json(res.statusMessage)
  }

  session.user = { ...session.user, emailAddress: newEmail }
  await session.save()
  return res.json(session.user)
}

export default handler
