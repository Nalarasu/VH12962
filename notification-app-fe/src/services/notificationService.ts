import axios from 'axios'

const API = 'http://4.224.186.213/evaluation-service/notifications'

export type Notification = {
  id: string
  notification_type: string
  title: string
  body: string
  created_at: string
}

export async function getNotifications(page: number, limit: number, type?: string) {
  const token = localStorage.getItem('token') || ''
  const res = await axios.get(API, {
    params: {
      page,
      limit,
      notification_type: type || undefined
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  return res.data
}
