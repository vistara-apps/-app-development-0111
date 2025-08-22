import React from 'react'
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card'
import { useLeaderboard } from '../hooks/useLeaderboard'
import { useUserData } from '../hooks/useUserData'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Medal, 
  Award,
  TrendingUp,
  Users,
  Coins
} from 'lucide-react'
import { truncateAddress, formatCurrency, formatNumber } from '../lib/utils'

const Leaderboard: React.FC = () => {
  const { leaderboard, isLoading } = useLeaderboard()
  const { userData } = useUserData()

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted">#{rank}</span>
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      const colors = {
        1: 'from-yellow-400 to-yellow-600',
        2: 'from-gray-300 to-gray-500',
        3: 'from-amber-400 to-amber-600'
      }
      return `bg-gradient-to-r ${colors[rank as keyof typeof colors]} text-white`
    }
    return 'bg-surface text-foreground'
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="animate-pulse space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="h-16 bg-surface rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Leaderboard</h1>
        <p className="text-muted text-lg">
          Top participants in the Solana Presale Pro ecosystem
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Leaderboard */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5" />
                <span>Top Contributors</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {leaderboard.map((entry, index) => (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 flex items-center space-x-4 hover:bg-surface/50 transition-colors ${
                      userData?.walletAddress === entry.walletAddress ? 'bg-primary/10 border-l-4 border-primary' : ''
                    }`}
                  >
                    {/* Rank */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${getRankBadge(entry.rank)}`}>
                      {entry.rank <= 3 ? getRankIcon(entry.rank) : entry.rank}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold truncate">{entry.username}</h3>
                        {entry.rank <= 10 && (
                          <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
                            Top 10
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted truncate">
                        {truncateAddress(entry.walletAddress)}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 text-right">
                      <div>
                        <p className="text-sm font-semibold">{formatNumber(entry.score)}</p>
                        <p className="text-xs text-muted">Score</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{formatCurrency(entry.contribution)}</p>
                        <p className="text-xs text-muted">Contributed</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{entry.referrals}</p>
                        <p className="text-xs text-muted">Referrals</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          {/* Your Position */}
          {userData && (
            <Card variant="gradient-border">
              <CardHeader>
                <CardTitle className="text-center">Your Position</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">#47</span>
                </div>
                <p className="text-sm text-muted mb-2">Current Rank</p>
                <p className="text-2xl font-bold mb-4">{formatNumber(userData.leaderboardScore)}</p>
                <p className="text-sm text-muted">Total Score</p>
              </CardContent>
            </Card>
          )}

          {/* Leaderboard Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="text-sm">Total Participants</span>
                </div>
                <span className="font-semibold">{formatNumber(leaderboard.length * 20)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Coins className="w-4 h-4 text-accent" />
                  <span className="text-sm">Avg. Contribution</span>
                </div>
                <span className="font-semibold">
                  {formatCurrency(leaderboard.reduce((sum, entry) => sum + entry.contribution, 0) / leaderboard.length)}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-accent" />
                  <span className="text-sm">Top Score</span>
                </div>
                <span className="font-semibold">{formatNumber(leaderboard[0]?.score || 0)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Rewards Info */}
          <Card>
            <CardHeader>
              <CardTitle>Ranking Rewards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                <p className="text-sm font-medium text-yellow-300">🥇 Rank 1-3</p>
                <p className="text-xs text-muted">Exclusive NFT + 50% bonus</p>
              </div>
              
              <div className="p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <p className="text-sm font-medium text-blue-300">🏆 Rank 4-10</p>
                <p className="text-xs text-muted">Special NFT + 25% bonus</p>
              </div>
              
              <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                <p className="text-sm font-medium text-green-300">⭐ Rank 11-50</p>
                <p className="text-xs text-muted">Badge NFT + 10% bonus</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard