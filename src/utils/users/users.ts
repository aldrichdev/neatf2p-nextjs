import { User } from '@globalTypes/User'
import { queryDatabase } from '@utils/db'
import { UserDataRow } from '@globalTypes/Database/Users/UserDataRow'

export const UserIsLoggedIn = (user: User) => user?.id !== 'NULL'

export const UserExists = (user: User) => user?.id !== null && user?.id !== 'NULL' && user?.id?.length > 0

/** Whether or not a user's password reset token has expired.
 * `userDateModifiedMillis`: the user's dateModified value converted to milliseconds.
 */
export const ResetTokenHasExpired = (userDateModifiedMillis: number) =>
  (new Date().getTime() - userDateModifiedMillis) / 60000 > 10

/** Gets a user by email, server-side only. */
export const getUserByEmail = async (email: string): Promise<UserDataRow | undefined> => {
  const response = await queryDatabase<UserDataRow[][]>('website', 'CALL GetUser(?)', [email])

  if (!Array.isArray(response)) {
    throw new Error(String(response.error))
  }

  return response[0]?.[0]
}

/** Records a successful login. Server-side only. */
export const saveLogin = async (userId: string | number, sessionId: string, userIp: string) => {
  const now = new Date().toISOString()

  const response = await queryDatabase(
    'website',
    'UPDATE users SET session = ?, lastLogin = ?, loginIp = ?, dateModified = ? WHERE id = ?',
    [sessionId, now, userIp, now, String(userId)],
  )

  if ('error' in (response as object)) {
    throw new Error(String((response as { error: unknown }).error))
  }
}

/** Picks the fields that are safe to keep in the session and send to the browser.
 * Leaves out password and salt.
 */
export const toSessionUser = (row: UserDataRow): User => ({
  id: String(row.id),
  username: row.username,
  emailAddress: row.emailAddress,
  lastLogin: row.lastLogin as unknown as Date,
  isAdmin: Boolean(row.isAdmin),
  dateModified: row.dateModified,
})
