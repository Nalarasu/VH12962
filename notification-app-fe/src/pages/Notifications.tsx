import React, { useEffect, useState } from 'react'
import { getNotifications } from '../services/notificationService'
import NotificationCard from '../components/NotificationCard'
import { Log } from '../utils/logger'
import { Box, Select, MenuItem, Pagination, Typography, Stack } from '@mui/material'

const TYPES = ['All', 'Event', 'Result', 'Placement']

export default function Notifications() {
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [type, setType] = useState<string>('All')
  const [items, setItems] = useState<any[]>([])
  const [total, setTotal] = useState(0)
  const [readIds, setReadIds] = useState<string[]>(() => JSON.parse(localStorage.getItem('readNotifications') || '[]'))

  useEffect(() => {
    Log('info', 'page', 'Notifications page loaded')
    fetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, type])

  async function fetch() {
    try {
      const t = type === 'All' ? undefined : type
      const data = await getNotifications(page, limit, t)
      // Assume response has data and meta
      setItems(data.data || [])
      setTotal(data.meta?.total || 0)
      Log('info', 'api', 'Notifications fetched successfully')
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
        <Typography variant="h5">Notifications</Typography>
        <Select value={type} onChange={(e: any) => { setType(String(e.target.value)) }} size="small">
          {TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </Select>
      </Stack>

      {items.map((n: any) => (
        <NotificationCard key={n.id} n={n} isRead={readIds.includes(n.id)} onOpen={onOpen} />
      ))}

      <Box sx={{ mt: 2 }} display="flex" justifyContent="center">
        <Pagination count={Math.max(1, Math.ceil(total / limit))} page={page} onChange={(e: any, p: number) => setPage(p)} />
      </Box>
    </Box>
  )
}
