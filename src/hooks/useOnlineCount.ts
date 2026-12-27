import { OnlineCountContext } from '@contexts/OnlineCountContext'
import { useContext } from 'react'

export const useOnlineCount = () => useContext(OnlineCountContext)
