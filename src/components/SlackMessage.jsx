import clsx from 'clsx'
import Button from './Button'

export default function SlackMessage({ author, authorName, text, timestamp, buttons, onButtonClick, isTyping }) {
  const isBot = author === 'bot'
  const initial = authorName?.[0]?.toUpperCase() || '?'

  return (
    <div className="flex gap-3 py-2 page-enter">
      <div className={clsx(
        'flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold',
        isBot ? 'bg-[#36C5F0]' : 'bg-[#E2E8F0] text-[#64748B]'
      )}>
        {isBot ? 'RB' : initial}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2">
          <span className={clsx('text-sm font-semibold', isBot ? 'text-[#2563EB]' : 'text-[#0F172A]')}>
            {authorName}
          </span>
          <span className="text-xs text-[#64748B]">{timestamp}</span>
        </div>
        {isTyping ? (
          <div className="mt-1 flex gap-1 items-center h-5">
            <span className="w-2 h-2 bg-[#64748B] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 bg-[#64748B] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 bg-[#64748B] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        ) : (
          <p className="mt-1 text-sm text-[#0F172A] whitespace-pre-wrap break-words">{text}</p>
        )}
        {buttons && buttons.length > 0 && !isTyping && (
          <div className="mt-2 flex gap-2 flex-wrap">
            {buttons.map(btn => (
              <Button
                key={btn.action}
                variant={btn.variant === 'primary' ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => onButtonClick?.(btn.action)}
              >
                {btn.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
