const CATEGORY_COLORS = {
  password_reset: 'bg-[#2563EB]',
  vpn_failure: 'bg-[#D97706]',
  software_provisioning: 'bg-[#7C3AED]',
  file_access: 'bg-[#059669]',
  unknown: 'bg-[#64748B]',
}

const CATEGORY_LABELS = {
  password_reset: 'Password Reset',
  vpn_failure: 'VPN Failure',
  software_provisioning: 'Software Provisioning',
  file_access: 'File Access',
  unknown: 'Unknown',
}

export default function CategoryBreakdown({ data }) {
  const maxCount = Math.max(...data.map(d => d.count), 1)

  return (
    <div className="space-y-4">
      {data.map(item => {
        const pct = Math.round((item.count / maxCount) * 100)
        const resolvedPct = item.count > 0 ? Math.round((item.resolved / item.count) * 100) : 0
        return (
          <div key={item.category}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-[#0F172A]">{CATEGORY_LABELS[item.category] || item.category}</span>
              <span className="text-sm text-[#64748B]">{item.resolved} resolved ({resolvedPct}%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#F1F5F9] rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${CATEGORY_COLORS[item.category] || 'bg-[#64748B]'} transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-sm text-[#64748B] w-6 text-right">{item.count}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
