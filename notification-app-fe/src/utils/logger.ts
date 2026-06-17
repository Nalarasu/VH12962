export function Log(level: 'info' | 'error' | 'warn', category: string, message: string) {
  const ts = new Date().toISOString()
  if (level === 'error') console.error(ts, category, message)
  else if (level === 'warn') console.warn(ts, category, message)
  else console.log(ts, category, message)
}
