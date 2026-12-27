import { cn } from '@utils/cn'

type OnlinePlayersProps = {
  /** The raw count of players, fetched from the API. */
  count: number
  /** Whether the online count is shown in the nav bar. */
  inNavBar?: boolean
  className?: string
}

const OnlinePlayers = ({ count, inNavBar, className }: OnlinePlayersProps) => {
  const noPlayersOnline = count === 0

  if (typeof count !== 'number') return null

  return (
    <p
      className={cn(
        'flex items-center justify-center gap-2 text-sm',
        inNavBar ? 'text-white' : 'text-neutral-600 dark:text-neutral-400',
        className,
      )}
    >
      <span className='h-2 w-2 rounded-full bg-green-600' aria-hidden />
      {noPlayersOnline ? (
        'World is online'
      ) : (
        <span>
          {count} player{count > 1 ? 's' : ''} online
        </span>
      )}
    </p>
  )
}

export default OnlinePlayers
