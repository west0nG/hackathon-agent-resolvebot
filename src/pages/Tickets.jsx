import { useState } from 'react'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import Button from '../components/Button'
import TicketRow from '../components/TicketRow'
import { useTickets } from '../context/TicketContext'

export default function Tickets() {
  const { tickets } = useTickets()
  const [statusFilter, setStatusFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filtered = tickets
    .filter(t => {
      if (statusFilter === 'resolved') return t.outcome === 'resolved'
      if (statusFilter === 'escalated') return t.escalated === true
      if (statusFilter === 'pending') return t.outcome === 'pending'
      return true
    })
    .filter(t => categoryFilter === 'all' || t.category === categoryFilter)

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <Navbar />
      <main className="pt-14 px-6 py-8 max-w-7xl mx-auto page-enter">
        <h1 className="text-3xl font-bold text-[#0F172A]">Ticket Audit Log</h1>
        <p className="text-[#64748B] mt-1 mb-8">Complete record of all IT requests processed today</p>

        <Card padding="sm">
          <div className="px-4 py-3 border-b border-[#E2E8F0] flex flex-wrap gap-3 items-center">
            <div className="flex gap-2">
              {['all', 'resolved', 'escalated', 'pending'].map(status => (
                <Button
                  key={status}
                  variant={statusFilter === status ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>

            <select
              className="text-sm border border-[#E2E8F0] rounded-lg px-3 py-1.5 text-[#0F172A] bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-colors"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="password_reset">Password Reset</option>
              <option value="vpn_failure">VPN Failure</option>
              <option value="software_provisioning">Software Provisioning</option>
              <option value="file_access">File Access</option>
            </select>

            <span className="text-sm text-[#64748B] ml-auto">
              {filtered.length} of {tickets.length} tickets
            </span>
          </div>

          <table className="w-full">
            <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <tr>
                {['Ticket ID', 'Requestor', 'Category', 'Strategy', 'Status', 'Time'].map(col => (
                  <th
                    key={col}
                    className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-[#64748B]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-[#64748B]">
                    No tickets match the current filters
                  </td>
                </tr>
              ) : (
                filtered.map((ticket, i) => (
                  <TicketRow key={ticket.ticket_id} ticket={ticket} index={i} />
                ))
              )}
            </tbody>
          </table>
        </Card>
      </main>
    </div>
  )
}
