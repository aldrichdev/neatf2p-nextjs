import { NextApiRequest, NextApiResponse } from 'next'

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  const { username, password } = req.body

  // Sokme stuff here
}

export default handler
