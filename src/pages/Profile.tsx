import React from 'react'
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useUserData } from '../hooks/useUserData'
import { motion } from 'framer-motion'
import { 
  User, 
  Wallet, 
  Award, 
  Users,
  Coins,
  Calendar,
  Share2,
  Copy,
  ExternalLink
} from 'lucide-react'
import { truncateAddress, formatCurrency, formatNumber } from '../lib/utils'

const Profile: React.FC = () => {
  const { userData } = useUserData()

  const handleCopyReferral = () => {
    if (userData?.referralCode) {
      navigator.clipboard.writeText(`https://presale.app/ref/${userData.referralCode}`)
      alert('Referral link copied to clipboard!')
    }
  }

  const achievements = [
    {
      id: 1,
      name: 'Early Bird',
      description: 'First 100 participants',
      icon: '🐦',
      earned: true,
      date: new Date('2024-01-16')
    },
    {
      id: 2,
      name: 'High Roller',
      description: 'Contributed over $1000',
      icon: '💎',
      earned: false,
      date: null
    },
    {
      id: 3,
      name: 'Social Butterfly',
      description: 'Referred 5+ friends',
      icon: '🦋',
      earned: false,
      date: null
    },
    {
      id: 4,
      name: 'Lucky Spinner',
      description: 'Won legendary reward',
      icon: '🍀',
      earned: false,
      date: null
    }
  ]

  if (!userData) {
    return (
      <div className="container py-8">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="p-8">
            <Wallet className="w-16 h-16 mx-auto mb-4 text-muted" />
            <h2 className="text-xl font-semibold mb-2">Connect Your Wallet</h2>
            <p className="text-muted mb-4">
              Connect your Solana wallet to view your profile and stats
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Your Profile</h1>
        <p className="text-muted text-lg">
          Track your progress and achievements in the presale
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Overview */}
        <div className="lg:col-span-2 space-y-6">
          <Card variant="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Profile Overview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted">Wallet Address</label>
                    <div className="flex items-center space-x-2 mt-1">
                      <code className="bg-surface px-2 py-1 rounded text-sm">
                        {truncateAddress(userData.walletAddress, 6)}
                      </code>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => navigator.clipboard.writeText(userData.walletAddress)}
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-muted">Member Since</label>
                    <p className="text-foreground font-medium">
                      {userData.joinedAt.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted">Leaderboard Score</label>
                    <p className="text-2xl font-bold text-primary">{formatNumber(userData.leaderboardScore)}</p>
                  </div>

                  <div>
                    <label className="text-sm text-muted">Current Rank</label>
                    <p className="text-xl font-semibold">#47</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardContent className="p-4 text-center">
                  <Coins className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{formatCurrency(userData.totalContribution)}</p>
                  <p className="text-sm text-muted">Contributed</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{userData.referralCount}</p>
                  <p className="text-sm text-muted">Referrals</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardContent className="p-4 text-center">
                  <Calendar className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{userData.spinAttempts}</p>
                  <p className="text-sm text-muted">Spins</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardContent className="p-4 text-center">
                  <Award className="w-6 h-6 mx-auto mb-2 text-accent" />
                  <p className="text-2xl font-bold">{userData.earnedNFTs.length}</p>
                  <p className="text-sm text-muted">NFT Badges</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border ${
                      achievement.earned 
                        ? 'bg-green-500/10 border-green-500/30' 
                        : 'bg-surface border-border opacity-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{achievement.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold">{achievement.name}</h4>
                        <p className="text-sm text-muted">{achievement.description}</p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-accent mt-1">
                            Earned {achievement.date.toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      {achievement.earned && (
                        <div className="text-green-400">✅</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Referral Program */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share2 className="w-5 h-5" />
                <span>Referral Program</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                <p className="text-sm font-medium text-primary">Your Referral Code</p>
                <code className="text-xs text-muted mt-1 block">{userData.referralCode}</code>
              </div>

              <Button onClick={handleCopyReferral} className="w-full" variant="outline">
                <Copy className="w-4 h-4 mr-2" />
                Copy Referral Link
              </Button>

              <div className="text-center text-sm text-muted">
                <p>Earn 10% of referred contributions!</p>
                <p>Plus bonus points for each referral</p>
              </div>
            </CardContent>
          </Card>

          {/* NFT Badges */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>NFT Badges</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {userData.earnedNFTs.length > 0 ? (
                <div className="space-y-3">
                  {userData.earnedNFTs.map((nft) => (
                    <div key={nft.badgeId} className="p-3 bg-surface rounded-lg">
                      <h4 className="font-semibold text-sm">{nft.name}</h4>
                      <p className="text-xs text-muted">{nft.description}</p>
                      <p className="text-xs text-accent mt-1">
                        Minted {nft.mintedTimestamp.toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted text-sm">No badges earned yet</p>
                  <p className="text-xs text-muted mt-1">
                    Participate more to earn exclusive NFT badges!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Staking History */}
          <Card>
            <CardHeader>
              <CardTitle>Staking History</CardTitle>
            </CardHeader>
            <CardContent>
              {userData.stakingHistory.length > 0 ? (
                <div className="space-y-3">
                  {userData.stakingHistory.map((stake, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-surface rounded">
                      <div>
                        <p className="text-sm font-medium">{stake.tier} Tier</p>
                        <p className="text-xs text-muted">
                          {stake.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                      <p className="font-semibold">${stake.amount}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-muted text-sm">No staking history</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Start Staking
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Profile