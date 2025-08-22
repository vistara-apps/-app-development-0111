import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import Presale from './pages/Presale'
import Leaderboard from './pages/Leaderboard'
import DailySpin from './pages/DailySpin'
import Profile from './pages/Profile'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/presale" element={<Presale />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/spin" element={<DailySpin />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AppShell>
      </Router>
    </QueryClientProvider>
  )
}

export default App