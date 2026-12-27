import { OnlineCountContext } from '@contexts/OnlineCountContext'
import { useRouter } from 'next/router'
import { ReactNode, useEffect, useState } from 'react'

export const OnlineCountProvider = ({ initialCount, children }: { initialCount: number; children: ReactNode }) => {
  const [count, setCount] = useState(initialCount)
  const { asPath } = useRouter()

  useEffect(() => {
    const refresh = async () => {
      try {
        const response = await fetch('/api/getOnlinePlayerCount')
        if (response.ok) setCount(await response.json())
      } catch {
        // Keep the last known count.
      }
    }

    refresh()
    const interval = setInterval(refresh, 60_000)
    return () => clearInterval(interval)
  }, [asPath])

  return <OnlineCountContext.Provider value={count}>{children}</OnlineCountContext.Provider>
}
