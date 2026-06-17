import React from 'react'
import { Container } from '@mui/material'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <Container sx={{ mt: 4 }}>
      <AppRoutes />
    </Container>
  )
}
