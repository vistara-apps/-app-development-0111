import { useState, useEffect } from 'react'

interface LeaderboardEntry {
  userId: string
  walletAddress: string
  username: string
  score: number
  rank: number
  contribution: number
  referrals: number
  nftBadges: number
}

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockData: LeaderboardEntry[] = [
        {
          userId: 'user_001',
          walletAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
          username: 'CryptoWhale',
          score: 5420,
          rank: 1,
          contribution: 25000,
          referrals: 15,
          nftBadges: 5
        },
        {
          userId: 'user_002',
          walletAddress: 'FkGkxQYQx2zp8LkrRhgxdpnZ3YvQ8QXvQRAyrZzDsGYd',
          username: 'SolanaBuilder',
          score: 4890,
          rank: 2,
          contribution: 18500,
          referrals: 12,
          nftBadges: 4
        },
        {
          userId: 'user_003',
          walletAddress: 'HnfGbN2qXc9kLMrSdgxeDnZ3YvQ8QXvQRAyrZzDsGYd',
          username: 'TokenMaster',
          score: 4320,
          rank: 3,
          contribution: 15000,
          referrals: 10,
          nftBadges: 3
        },
        {
          userId: 'user_004',
          walletAddress: 'QrKvF8RtY3mN1oLpQdgxeDnZ3YvQ8QXvQRAyrZzDsGYd',
          username: 'DeFiExplorer',
          score: 3850,
          rank: 4,
          contribution: 12000,
          referrals: 8,
          nftBadges: 3
        },
        {
          userId: 'user_005',
          walletAddress: 'WmTgH5NtZ2kQ7PqRdgxeDnZ3YvQ8QXvQRAyrZzDsGYd',
          username: 'Web3Pioneer',
          score: 3420,
          rank: 5,
          contribution: 9500,
          referrals: 7,
          nftBadges: 2
        }
      ]
      
      setLeaderboard(mockData)
      setIsLoading(false)
    }, 1000)
  }, [])

  return { leaderboard, isLoading }
}