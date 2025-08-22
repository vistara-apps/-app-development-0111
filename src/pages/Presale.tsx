import React, { useState } from 'react'
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { motion } from 'framer-motion'
import { 
  Coins, 
  DollarSign, 
  Clock, 
  Users,
  Star,
  Shield,
  TrendingUp
} from 'lucide-react'
import { formatCurrency, formatNumber } from '../lib/utils'

const Presale: React.FC = () => {
  const { presaleData } = usePresaleData()
  const { userData } = useUserData()
  const [contributionAmount, setContributionAmount] = useState('')
  const [isContributing, setIsContributing] = useState(false)

  const stakingTiers = [
    {
      name: 'Bronze',
      minStake: 100,
      bonus: '5%',
      color: 'from-amber-600 to-amber-800',
      benefits: ['Early access', 'Basic rewards']
    },
    {
      name: 'Silver',
      minStake: 500,
      bonus: '10%',
      color: 'from-gray-400 to-gray-600',
      benefits: ['Priority allocation', 'Enhanced rewards', 'Exclusive updates']
    },
    {
      name: 'Gold',
      minStake: 1000,
      bonus: '20%',
      color: 'from-yellow-400 to-yellow-600',
      benefits: ['Maximum allocation', 'Premium rewards', 'VIP access', 'Direct team contact']
    }
  ]

  const handleContribute = async () => {
    if (!contributionAmount || !userData) return
    
    setIsContributing(true)
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsContributing(false)
    setContributionAmount('')
    alert('Contribution successful! 🎉')
  }

  const timeLeft = Math.ceil((presaleData.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  const progressPercentage = (presaleData.raisedAmountUSD / presaleData.hardCap) * 100

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">SPRO Token Presale</h1>
        <p className="text-muted text-lg">
          Join the revolutionary token launch with gamified rewards
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Presale Card */}
        <div className="lg:col-span-2">
          <Card variant="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <Coins className="w-6 h-6" />
                  <span>Live Presale</span>
                </span>
                <div className="flex items-center space-x-2 text-accent">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">{timeLeft} days left</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Progress Animation */}
              <div className="mb-8">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProgressBar
                    value={presaleData.raisedAmountUSD}
                    max={presaleData.hardCap}
                    variant="animated"
                    className="mb-4"
                  />
                </motion.div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-accent">{formatCurrency(presaleData.raisedAmountUSD)}</p>
                    <p className="text-sm text-muted">Raised</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{progressPercentage.toFixed(1)}%</p>
                    <p className="text-sm text-muted">Complete</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">{formatNumber(presaleData.participantCount)}</p>
                    <p className="text-sm text-muted">Participants</p>
                  </div>
                </div>
              </div>

              {/* Contribution Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Contribution Amount (USDC)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                    <input
                      type="number"
                      value={contributionAmount}
                      onChange={(e) => setContributionAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>Token Price:</span>
                  <span className="font-medium">${presaleData.tokenPrice}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>You'll receive:</span>
                  <span className="font-medium text-accent">
                    {contributionAmount ? (parseFloat(contributionAmount) / presaleData.tokenPrice).toLocaleString() : '0'} SPRO
                  </span>
                </div>

                <Button 
                  onClick={handleContribute}
                  disabled={!contributionAmount || !userData || isContributing}
                  className="w-full"
                  size="lg"
                >
                  {isContributing ? 'Processing...' : 'Contribute Now'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Staking Tiers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5" />
                <span>Staking Tiers</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {stakingTiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg bg-gradient-to-r ${tier.color} bg-opacity-10 border border-opacity-20`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{tier.name}</h4>
                    <span className="text-accent font-bold">+{tier.bonus}</span>
                  </div>
                  <p className="text-sm text-muted mb-2">Min: ${tier.minStake}</p>
                  <ul className="text-xs space-y-1">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-1">
                        <Shield className="w-3 h-3 text-accent" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Live Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Live Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Avg. Contribution</span>
                <span className="font-medium">{formatCurrency(presaleData.raisedAmountUSD / presaleData.participantCount)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Tokens Sold</span>
                <span className="font-medium">{formatNumber(presaleData.raisedAmountUSD / presaleData.tokenPrice)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Supply Remaining</span>
                <span className="font-medium text-accent">
                  {formatNumber(presaleData.totalTokensForSale - (presaleData.raisedAmountUSD / presaleData.tokenPrice))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Presale