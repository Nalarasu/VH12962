import React from 'react'
import { Card, CardContent, Typography, Chip, Box, Button } from '@mui/material'

type Props = {
  n: any
  isRead: boolean
  onOpen: (id: string) => void
}

const NotificationCard = ({ n, isRead, onOpen }: Props) => {
  return (
    <Card sx={{ mb: 1, opacity: isRead ? 0.6 : 1 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="subtitle1">{n.title}</Typography>
            <Typography variant="body2" color="text.secondary">{n.body}</Typography>
            <Typography variant="caption" color="text.secondary">{n.created_at}</Typography>
          </Box>
          <Box textAlign="right">
            <Chip label={n.notification_type} size="small" sx={{ mb: 1 }} />
            <div>
              <Button size="small" onClick={() => onOpen(n.id)}>Open</Button>
            </div>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export default NotificationCard
