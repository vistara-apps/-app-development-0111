import React, { useState } from 'react'
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useUserData } from '../hooks/useUserData'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  RotateCcw, 
  Gift, 
  Star,
  Coins,
  Trophy,
  Zap
} from 'lucide-react'

const DailySpin: React.FC = () => {
  const { userData, updateSpinAttempts } = useUserData()
  const [isSpinning, setIsSpinning] = useState(false)
  const [spinResult, setSpinResult] = useState<any>(null)
  const [rotation, setRotation] = useState(0)

  const rewards = [
    { id: 1, name: '50 Bonus Tokens', icon: '🪙', rarity: 'common', color: '#22c55e' },
    { id: 2, name: 'Early Access Pass', icon: '🎫', rarity: 'rare', color: '#3b82f6' },
    { id: 3, name: '100 Bonus Tokens', icon: '💰', rarity: 'common', color: '#22c55e' },
    { id: 4, name: 'Exclusive NFT Badge', icon: '🏆', rarity: 'legendary', color: '#f59e0b' },
    { id: 5, name: '25 Bonus Tokens', icon: '🥉', rarity: 'common', color: '#22c55e' },
    { id: 6, name: 'Priority Allocation', icon: '⭐', rarity: 'epic', color: '#8b5cf6' },
    { id: 7, name: '75 Bonus Tokens', icon: '💎', rarity: 'rare', color: '#3b82f6' },
    { id: 8, name: '2x Referral Bonus', icon: '🔥', rarity: 'epic', color: '#8b5cf6' },
  ]

  const handleSpin = async () => {
    if (!userData || userData.hasSpunToday || isSpinning) return

    setIsSpinning(true)
    
    // Generate random result
    const randomIndex = Math.floor(Math.random() * rewards.length)
    const selectedReward = rewards[randomIndex]
    
    // Calculate rotation (multiple full spins + position)
    const spins = 5 + Math.random() * 3 // 5-8 full spins
    const finalRotation = rotation + (spins * 360) + (randomIndex * 45)
    
    setRotation(finalRotation)
    
    // Wait for spin animation
    setTimeout(() => {
      setSpinResult(selectedReward)
      setIsSpinning(false)
      updateSpinAttempts()
    }, 3000)
  }

  const canSpin = userData && !userData.hasSpunToday && !isSpinning

  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Daily Spin Wheel</h1>
        <p className="text-muted text-lg">
          Spin once per day to win exclusive rewards and boost your score!
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Spin Wheel */}
          <Card variant="gradient-border" className="relative overflow-hidden">
            <CardContent className="p-8 text-center">
              <div className="relative w-80 h-80 mx-auto mb-8">
                {/* Wheel */}
                <motion.div
                  className="w-full h-full rounded-full relative spin-wheel border-4 border-white/20"
                  animate={{ rotate: rotation }}
                  transition={{ 
                    duration: isSpinning ? 3 : 0, 
                    ease: isSpinning ? "easeOut" : "linear" 
                  }}
                >
                  {rewards.map((reward, index) => (
                    <div
                      key={reward.id}
                      className="absolute w-1/2 h-1/2 origin-bottom-left"
                      style={{
                        transform: `rotate(${index * 45}deg)`,
                        left: '50%',
                        top: '50%',
                      }}
                    >
                      <div 
                        className="w-full h-full flex items-center justify-center"
                        style={{ 
                          clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                          backgroundColor: `${reward.color}20`,
                          border: `2px solid ${reward.color}40`
                        }}
                      >
                        <div className="text-2xl mt-8">
                          {reward.icon}
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* Pointer */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                  <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
                </div>

                {/* Center Button */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <Button
                    onClick={handleSpin}
                    disabled={!canSpin}
                    className="w-16 h-16 rounded-full text-lg font-bold"
                    size="lg"
                  >
                    {isSpinning ? (
                      <RotateCcw className="w-6 h-6 animate-spin" />
                    ) : (
                      'SPIN'
                    )}
                  </Button>
                </div>
              </div>

              {/* Status */}
              <div className="text-center">
                {userData?.hasSpunToday ? (
                  <p className="text-muted">Come back tomorrow for another spin!</p>
                ) : canSpin ? (
                  <p className="text-accent font-medium">Ready to spin! Good luck! 🍀</p>
                ) : (
                  <p className="text-muted">Connect your wallet to start spinning</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Rewards & Info */}
          <div className="space-y-6">
            {/* Spin Result */}
            <AnimatePresence>
              {spinResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                >
                  <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30">
                    <CardHeader>
                      <CardTitle className="text-center text-xl">
                        🎉 Congratulations! 🎉
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="text-4xl mb-2">{spinResult.icon}</div>
                      <h3 className="text-lg font-bold mb-2">{spinResult.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        spinResult.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-300' :
                        spinResult.rarity === 'epic' ? 'bg-purple-500/20 text-purple-300' :
                        spinResult.rarity === 'rare' ? 'bg-blue-500/20 text-blue-300' :
                        'bg-green-500/20 text-green-300'
                      }`}>
                        {spinResult.rarity.toUpperCase()}
                      </span>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* User Stats */}
            {userData && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Star className="w-5 h-5" />
                    <span>Your Spin Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-surface rounded-lg">
                      <p className="text-2xl font-bold text-primary">{userData.spinAttempts}</p>
                      <p className="text-sm text-muted">Total Spins</p>
                    </div>
                    <div className="text-center p-3 bg-surface rounded-lg">
                      <p className="text-2xl font-bold text-accent">{userData.leaderboardScore}</p>
                      <p className="text-sm text-muted">Current Score</p>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm font-medium text-primary">💡 Pro Tip</p>
                    <p className="text-xs text-muted mt-1">
                      Refer friends to earn bonus spins and multiply your rewards!
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Available Rewards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Gift className="w-5 h-5" />
                  <span>Possible Rewards</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-2">
                  {rewards.map((reward) => (
                    <div
                      key={reward.id}
                      className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface/50 transition-colors"
                    >
                      <span className="text-xl">{reward.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{reward.name}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        reward.rarity === 'legendary' ? 'bg-yellow-500/20 text-yellow-300' :
                        reward.rarity === 'epic' ? 'bg-purple-500/20 text-purple-300' :
                        reward.rarity === 'rare' ? 'bg-blue-500/20 text-blue-300' :
                        'bg-green-500/20 text-green-300'
                      }`}>
                        {reward.rarity}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailySpin