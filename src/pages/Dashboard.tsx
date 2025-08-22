import React from 'react'
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  Users, 
  Trophy, 
  Coins,
  Clock,
  Target
} from 'lucide-react'
import { formatCurrency, formatNumber } from '../lib/utils'

const Dashboard: React.FC = () => {
  const { presaleData } = usePresaleData()
  const { userData } = useUserData()

  const stats = [
    {
      title: 'Total Raised',
      value: formatCurrency(presaleData.raisedAmountUSD),
      icon: TrendingUp,
      change: '+12.5%'
    },
    {
      title: 'Participants',
      value: formatNumber(presaleData.participantCount),
      icon: Users,
      change: '+8.3%'
    },
    {
      title: 'Days Left',
      value: Math.ceil((presaleData.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
      icon: Clock,
      change: 'Until end'
    },
    {
      title: 'Your Score',
      value: userData?.leaderboardScore || 0,
      icon: Trophy,
      change: 'Rank #47'
    }
  ]

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Welcome to Solana Presale Pro
        </h1>
        <p className="text-muted text-lg">
          Gamify your token launch experience and maximize your engagement
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-accent">{stat.change}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Presale Progress */}
        <Card variant="gradient-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5" />
              <span>Presale Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressBar
              value={presaleData.raisedAmountUSD}
              max={presaleData.hardCap}
              variant="animated"
              label="Funding Progress"
              className="mb-6"
            />
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-muted">Soft Cap</p>
                <p className="text-lg font-semibold">{formatCurrency(presaleData.softCap)}</p>
              </div>
              <div>
                <p className="text-sm text-muted">Hard Cap</p>
                <p className="text-lg font-semibold">{formatCurrency(presaleData.hardCap)}</p>
              </div>
            </div>

            <Link to="/presale">
              <Button className="w-full">
                <Coins className="w-4 h-4 mr-2" />
                Join Presale
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/spin">
              <Button variant="outline" className="w-full justify-start">
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mr-3 flex items-center justify-center">
                  🎰
                </div>
                <div className="text-left">
                  <p className="font-medium">Daily Spin</p>
                  <p className="text-sm text-muted">
                    {userData?.hasSpunToday ? 'Come back tomorrow!' : 'Spin now for rewards!'}
                  </p>
                </div>
              </Button>
            </Link>

            <Link to="/leaderboard">
              <Button variant="outline" className="w-full justify-start">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mr-3 flex items-center justify-center">
                  🏆
                </div>
                <div className="text-left">
                  <p className="font-medium">Leaderboard</p>
                  <p className="text-sm text-muted">Check your ranking</p>
                </div>
              </Button>
            </Link>

            <Link to="/profile">
              <Button variant="outline" className="w-full justify-start">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mr-3 flex items-center justify-center">
                  👤
                </div>
                <div className="text-left">
                  <p className="font-medium">Your Profile</p>
                  <p className="text-sm text-muted">View badges & stats</p>
                </div>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard