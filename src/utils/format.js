import { formatDistanceToNow, format, isToday } from 'date-fns'

export function formatRelativeTime(isoString) {
  const date = new Date(isoString)
  if (isToday(date)) {
    const distance = formatDistanceToNow(date, { addSuffix: true })
    // If within 1 hour show relative, else show time
    const diffMs = Date.now() - date.getTime()
    if (diffMs < 3600000) return distance
    return 'Today ' + format(date, 'h:mm a')
  }
  return format(date, 'MMM d, h:mm a')
}

export function formatTicketId(index) {
  return 'TKT-' + String(index).padStart(4, '0')
}

export function generateRequestId() {
  return 'req_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)
}

export function generateSlackTimestamp() {
  const now = new Date()
  const h = now.getHours()
  const m = now.getMinutes()
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  const min = String(m).padStart(2, '0')
  return `${hour}:${min} ${ampm}`
}
