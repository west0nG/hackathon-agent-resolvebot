import { Inbox, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react'
import Navbar from '../components/Navbar'
import StatCard from '../components/StatCard'
import TicketRow from '../components/TicketRow'
import CategoryBreakdown from '../components/CategoryBreakdown'
import Card from '../components/Card'
import { useTickets } from '../context/TicketContext'

export default function Dashboard() {
  const { tickets } = useTickets()

  const total = tickets.length
  const resolved = tickets.filter(t => t.outcome === 'resolved').length
  const escalated = tickets.filter(t => t.escalated === true).length
  const rate = total > 0 ? (resolved / total * 100).toFixed(0) : '0'

  const categories = ['password_reset', 'vpn_failure', 'software_provisioning', 'file_access']
  const categoryData = categories.map(cat => ({
    category: cat,
    count: tickets.filter(t => t.category === cat).length,
    resolved: tickets.filter(t => t.category === cat && t.outcome === 'resolved').length,
  }))

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <Navbar />
      <main className="pt-14 px-6 py-8 max-w-7xl mx-auto page-enter">
        <h1 className="text-3xl font-bold text-[#0F172A]">IT Help Desk Overview</h1>
        <p className="text-[#64748B] mt-1 mb-8">ResolveBot — AI-powered Tier-1 auto-resolution</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 stagger-children">
          <StatCard
            label="Requests Today"
            value={total}
            icon={<Inbox className="h-5 w-5" />}
            color="blue"
            trend="up"
            subtext="vs yesterday"
          />
          <StatCard
            label="Auto-Resolved"
            value={resolved}
            icon={<CheckCircle className="h-5 w-5" />}
            color="green"
            trend="up"
            subtext={`${rate}% resolution rate`}
          />
          <StatCard
            label="Escalated"
            value={escalated}
            icon={<AlertTriangle className="h-5 w-5" />}
            color="amber"
            trend="neutral"
            subtext="need human review"
          />
          <StatCard
            label="Resolution Rate"
            value={rate + '%'}
            icon={<TrendingUp className="h-5 w-5" />}
            color="purple"
            subtext="industry avg: 40%"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2" padding="sm">
            <h2 className="text-lg font-semibold px-4 py-3 border-b border-[#E2E8F0]">Recent Requests</h2>
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs font-medium uppercase tracking-wide text-[#64748B] bg-[#F8FAFC]">
                  <th className="px-4 py-2">Ticket ID</th>
                  <th className="px-4 py-2">Requestor</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Strategy</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {tickets.slice(0, 10).map((t, i) => (
                  <TicketRow ticket={t} index={i} key={t.ticket_id} />
                ))}
              </tbody>
            </table>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold mb-4">By Category</h2>
            <CategoryBreakdown data={categoryData} />
            <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
              <p className="text-xs text-[#64748B] uppercase tracking-wide mb-2">Top Insight</p>
              <p className="text-sm text-[#0F172A]">Password resets account for the largest share — prime candidate for API automation.</p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
