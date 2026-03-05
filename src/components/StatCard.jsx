import clsx from 'clsx'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import Card from './Card'

const COLOR_STYLES = {
  blue: 'bg-[#DBEAFE] text-[#2563EB]',
  green: 'bg-[#D1FAE5] text-[#059669]',
  purple: 'bg-[#EDE9FE] text-[#7C3AED]',
  amber: 'bg-[#FEF3C7] text-[#D97706]',
}

export default function StatCard({ label, value, subtext, trend, icon, color = 'blue' }) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">{label}</p>
          <p className="mt-2 text-3xl font-bold text-[#0F172A]">{value}</p>
          {subtext && (
            <p className="mt-1 flex items-center gap-1 text-sm text-[#64748B]">
              {trend === 'up' && <TrendingUp className="h-3 w-3 text-[#059669]" />}
              {trend === 'down' && <TrendingDown className="h-3 w-3 text-[#DC2626]" />}
              {trend === 'neutral' && <Minus className="h-3 w-3 text-[#64748B]" />}
              {subtext}
            </p>
          )}
        </div>
        <div className={clsx('p-2 rounded-lg', COLOR_STYLES[color])}>
          {icon}
        </div>
      </div>
    </Card>
  )
}
