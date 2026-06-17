export const weights: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1
}

export function scoreNotification(n: any) {
  const w = weights[n.notification_type] || 0
  const ts = Date.parse(n.created_at) || 0
  // Multiply weight so it dominates timestamp then add timestamp
  return w * 1e13 + ts
}
