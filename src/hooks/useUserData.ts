import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'

interface UserData {
  userId: string
  walletAddress: string
  referralCode: string
  leaderboardScore: number
  spinAttempts: number
  maxSpinsPerDay: number
  earnedNFTs: NFTBadge[]
  stakingHistory: StakingEntry[]
  joinedAt: Date
  totalContribution: number
  referralCount: number
  hasSpunToday: boolean
}

interface NFTBadge {
  badgeId: string
  name: string
  description: string
  imageUrl: string
  mintedTimestamp: Date
}

interface StakingEntry {
  amount: number
  timestamp: Date
  tier: string
}

export function useUserData() {
  const { publicKey, connected } = useWallet()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (connected && publicKey) {
      setIsLoading(true)
      
      // Simulate API call
      setTimeout(() => {
        setUserData({
          userId: 'user_123',
          walletAddress: publicKey.toBase58(),
          referralCode: 'REF_ABC123',
          leaderboardScore: 1250,
          spinAttempts: 7,
          maxSpinsPerDay: 1,
          earnedNFTs: [
            {
              badgeId: 'badge_1',
              name: 'Early Supporter',
              description: 'First 100 participants',
              imageUrl: '/nft-badge-1.png',
              mintedTimestamp: new Date('2024-01-16')
            }
          ],
          stakingHistory: [
            {
              amount: 1000,
              timestamp: new Date('2024-01-15'),
              tier: 'Bronze'
            }
          ],
          joinedAt: new Date('2024-01-15'),
          totalContribution: 500,
          referralCount: 3,
          hasSpunToday: false
        })
        setIsLoading(false)
      }, 1000)
    } else {
      setUserData(null)
    }
  }, [connected, publicKey])

  const updateSpinAttempts = () => {
    if (userData) {
      setUserData(prev => prev ? {
        ...prev,
        spinAttempts: prev.spinAttempts + 1,
        hasSpunToday: true,
        leaderboardScore: prev.leaderboardScore + 50
      } : null)
    }
  }

  return { userData, isLoading, updateSpinAttempts }
}