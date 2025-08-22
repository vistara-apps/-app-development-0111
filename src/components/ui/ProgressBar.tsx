import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

interface ProgressBarProps {
  value: number
  max: number
  className?: string
  variant?: 'animated' | 'static'
  label?: string
  showPercentage?: boolean
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  value, 
  max, 
  className, 
  variant = 'static',
  label,
  showPercentage = true
}) => {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showPercentage && <span className="text-sm text-muted">{percentage.toFixed(1)}%</span>}
        </div>
      )}
      
      <div className="w-full bg-border rounded-full h-2 overflow-hidden">
        {variant === 'animated' ? (
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        ) : (
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>
      
      <div className="flex justify-between text-xs text-muted mt-1">
        <span>{value.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  )
}

export default ProgressBar