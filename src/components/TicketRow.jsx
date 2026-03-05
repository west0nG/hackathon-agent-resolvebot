import { formatRelativeTime } from '../utils/format'
import Badge from './Badge'

const CATEGORY_LABELS = {
  password_reset: 'Password Reset',
  vpn_failure: 'VPN Failure',
  software_provisioning: 'Software',
  file_access: 'File Access',
  unknown: 'Unknown',
}

const STRATEGY_LABELS = {
  api_action: 'API Action',
  guided_flow: 'Guided Flow',
  escalate: 'Escalated',
}

export default function TicketRow({ ticket, onSelect, index }) {
  return (
    <tr
      className={`${index % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'} hover:bg-[#EFF6FF] cursor-pointer transition-colors duration-100`}
      onClick={() => onSelect?.(ticket)}
    >
      <td className="px-4 py-3 font-mono text-sm text-[#64748B]">{ticket.ticket_id}</td>
      <td className="px-4 py-3 text-sm text-[#0F172A]">{ticket.requestor}</td>
      <td className="px-4 py-3">
        <Badge variant={ticket.category}>{CATEGORY_LABELS[ticket.category] || ticket.category}</Badge>
      </td>
      <td className="px-4 py-3 text-sm text-[#64748B]">
        {ticket.resolution_strategy ? STRATEGY_LABELS[ticket.resolution_strategy] || ticket.resolution_strategy : '—'}
      </td>
      <td className="px-4 py-3">
        <Badge variant={ticket.escalated ? 'escalated' : ticket.outcome}>{ticket.escalated ? 'Escalated' : ticket.outcome.charAt(0).toUpperCase() + ticket.outcome.slice(1)}</Badge>
      </td>
      <td className="px-4 py-3 text-sm text-[#64748B]">{formatRelativeTime(ticket.created_at)}</td>
    </tr>
  )
}
