import clsx from 'clsx'

const PADDING = { sm: 'p-3', md: 'p-6', lg: 'p-8' }

export default function Card({ children, className, padding = 'md' }) {
  return (
    <div className={clsx(
      'bg-white border border-[#E2E8F0] rounded-xl shadow-sm transition-shadow duration-200',
      PADDING[padding],
      className
    )}>
      {children}
    </div>
  )
}
