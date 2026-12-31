import { NextApiRequest, NextApiResponse } from 'next'
import { handleError } from '@utils/api/apiUtils'
import { getIronSession } from 'iron-session'
import { sessionOptions } from '@models/session'
import { isOkPacket, queryDatabase } from '@utils/db'
import { OkPacket } from 'mysql'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { newUsername } = req.body

  try {
    const session = await getIronSession(req, res, sessionOptions)

    if (!session.user || !session.sessionId) {
      return res.status(403).json('Forbidden')
    }

    // Match on session so the username doesn't update if the session is stale
    const response = await queryDatabase<OkPacket>(
      'website',
      'UPDATE users SET username = ?, dateModified = ? WHERE id = ? AND session = ?',
      [newUsername, new Date().toISOString(), String(session.user.id), session.sessionId],
    )

    if (!isOkPacket(response)) {
      throw new Error(String(response.error))
    }

    if (response.affectedRows < 1) {
      return res.status(403).json('Forbidden')
    }

    session.user = { ...session.user, username: newUsername }
    await session.save()

    return res.json(session.user)
  } catch (error) {
    handleError(res, error, 'updateWebsiteUserUsername')
  }
}

export default handler
