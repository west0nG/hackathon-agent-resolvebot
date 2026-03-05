import clsx from 'clsx'

const VARIANT_STYLES = {
  resolved: 'bg-[#D1FAE5] text-[#059669]',
  escalated: 'bg-[#EDE9FE] text-[#7C3AED]',
  pending: 'bg-[#FEF3C7] text-[#D97706]',
  failed: 'bg-[#FEE2E2] text-[#DC2626]',
  password_reset: 'bg-[#DBEAFE] text-[#2563EB]',
  vpn_failure: 'bg-[#FEF3C7] text-[#D97706]',
  software_provisioning: 'bg-[#EDE9FE] text-[#7C3AED]',
  file_access: 'bg-[#D1FAE5] text-[#059669]',
  unknown: 'bg-[#F1F5F9] text-[#64748B]',
}

export default function Badge({ variant, children }) {
  return (
    <span className={clsx(
      'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
      VARIANT_STYLES[variant] || VARIANT_STYLES.unknown
    )}>
      {children}
    </span>
  )
}
