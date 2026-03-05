import clsx from 'clsx'

const VARIANT_STYLES = {
  primary: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-transparent',
  secondary: 'bg-white hover:bg-[#F1F5F9] text-[#0F172A] border-[#E2E8F0]',
  ghost: 'bg-transparent hover:bg-[#F1F5F9] text-[#64748B] border-transparent',
  danger: 'bg-[#DC2626] hover:bg-red-700 text-white border-transparent',
}

const SIZE_STYLES = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export default function Button({ variant = 'primary', size = 'md', onClick, disabled, loading, children, className }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 border rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-1',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        (disabled || loading) && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </button>
  )
}
