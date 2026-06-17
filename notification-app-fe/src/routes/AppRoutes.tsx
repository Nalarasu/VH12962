import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Notifications from '../pages/Notifications'
import PriorityNotifications from '../pages/PriorityNotifications'
import { Box, Button } from '@mui/material'

export default function AppRoutes() {
  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Button component={Link} to="/" sx={{ mr: 1 }} variant="outlined">All Notifications</Button>
        <Button component={Link} to="/priority" variant="outlined">Priority</Button>
      </Box>
      <Routes>
        <Route path="/" element={<Notifications />} />
        <Route path="/priority" element={<PriorityNotifications />} />
      </Routes>
    </Box>
  )
}
