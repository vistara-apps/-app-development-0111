import { useState, useEffect } from 'react'

interface PresaleData {
  tokenSymbol: string
  tokenPrice: number
  softCap: number
  hardCap: number
  totalTokensForSale: number
  raisedAmountUSD: number
  startDate: Date
  endDate: Date
  isActive: boolean
  participantCount: number
}

export function usePresaleData() {
  const [presaleData, setPresaleData] = useState<PresaleData>({
    tokenSymbol: 'SPRO',
    tokenPrice: 0.05,
    softCap: 100000,
    hardCap: 500000,
    totalTokensForSale: 10000000,
    raisedAmountUSD: 287500,
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-02-15'),
    isActive: true,
    participantCount: 1247
  })

  const [isLoading, setIsLoading] = useState(false)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPresaleData(prev => ({
        ...prev,
        raisedAmountUSD: prev.raisedAmountUSD + Math.random() * 100,
        participantCount: prev.participantCount + Math.floor(Math.random() * 3)
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return { presaleData, isLoading }
}