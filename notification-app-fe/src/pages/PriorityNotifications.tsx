import React, { useEffect, useState } from 'react'
import { getNotifications } from '../services/notificationService'
import NotificationCard from '../components/NotificationCard'
import { Log } from '../utils/logger'
import { scoreNotification } from '../utils/priority'
import { Box, Select, MenuItem, Typography, Stack, Button } from '@mui/material'

const TYPES = ['All', 'Event', 'Result', 'Placement']

export default function PriorityNotifications() {
  const [limit, setLimit] = useState<number>(10)
  const [type, setType] = useState<string>('All')
  const [items, setItems] = useState<any[]>([])
  const [readIds, setReadIds] = useState<string[]>(() => JSON.parse(localStorage.getItem('readNotifications') || '[]'))

  useEffect(() => {
    Log('info', 'page', 'Priority page loaded')
    fetchAll()
  }, [limit, type])

  async function fetchAll() {
    try {
      // fetch a larger page to choose top N
      const data = await getNotifications(1, 200, type === 'All' ? undefined : type)
      let list = data.data || []
      list.sort((a: any, b: any) => scoreNotification(b) - scoreNotification(a))
      setItems(list.slice(0, limit))
      Log('info', 'api', 'Priority fetched')
    } catch (err: any) {
      Log('error', 'api', err.message || 'fetch error')
    }
  }

  function onOpen(id: string) {
    const ids = Array.from(new Set([...readIds, id]))
    setReadIds(ids)
    localStorage.setItem('readNotifications', JSON.stringify(ids))
  }

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
        <Typography variant="h5">Priority Notifications</Typography>
        <Select value={limit} size="small" onChange={(e: any) => setLimit(Number(e.target.value))}>
          <MenuItem value={10}>Top 10</MenuItem>
          <MenuItem value={15}>Top 15</MenuItem>
          <MenuItem value={20}>Top 20</MenuItem>
        </Select>
        <Select value={type} onChange={(e: any) => setType(String(e.target.value))} size="small">
          {TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </Select>
        <Button variant="outlined" onClick={fetchAll}>Refresh</Button>
      </Stack>

      {items.map((n: any) => (
        <NotificationCard key={n.id} n={n} isRead={readIds.includes(n.id)} onOpen={onOpen} />
      ))}
    </Box>
  )
}
