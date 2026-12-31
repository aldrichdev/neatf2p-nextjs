import { sessionOptions } from '@models/session'
import { getUserByEmail } from '@utils/users/users'
import { getIronSession } from 'iron-session'
import { NextApiRequest, NextApiResponse } from 'next'

type IsEmailTakenResponse = {
  isTaken: boolean
}

const handler = async (req: NextApiRequest, res: NextApiResponse<IsEmailTakenResponse | string>) => {
  const { newEmail } = req.body

  const session = await getIronSession(req, res, sessionOptions)
  if (!session.user) return res.status(403).json('Forbidden')

  const user = await getUserByEmail(newEmail)

  return res.json({ isTaken: Boolean(user) })
}

export default handler
