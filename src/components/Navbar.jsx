import { Link, useLocation } from 'react-router-dom'
import { Shield } from 'lucide-react'
import clsx from 'clsx'

const LINKS = [
  { to: '/', label: 'Dashboard' },
  { to: '/demo', label: 'Demo' },
  { to: '/tickets', label: 'Tickets' },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-[#E2E8F0] shadow-sm flex items-center px-6 gap-8">
      <div className="flex items-center gap-2 font-bold text-[#0F172A]">
        <Shield className="h-5 w-5 text-[#2563EB]" />
        <span>ResolveBot</span>
      </div>
      <div className="flex items-center gap-1">
        {LINKS.map(link => {
          const isActive = pathname === link.to
          return (
            <Link
              key={link.to}
              to={link.to}
              className={clsx(
                'px-4 py-1 text-sm font-medium border-b-2 transition-colors',
                isActive
                  ? 'text-[#2563EB] border-[#2563EB]'
                  : 'text-[#64748B] border-transparent hover:text-[#0F172A] hover:border-[#CBD5E1]'
              )}
            >
              {link.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
