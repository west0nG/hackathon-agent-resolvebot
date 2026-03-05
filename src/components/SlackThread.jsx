import { useEffect, useRef } from 'react'
import SlackMessage from './SlackMessage'

export default function SlackThread({ messages, onButtonClick, requestId }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex flex-col h-full rounded-xl overflow-hidden shadow-sm border border-[#E2E8F0]">
      <div className="bg-[#4A154B] px-4 py-3 flex items-center gap-2">
        <span className="text-white font-semibold text-sm"># it-help</span>
        <span className="text-purple-300 text-xs">— IT Support Channel</span>
      </div>
      <div className="flex-1 overflow-y-auto bg-white px-4 py-2 min-h-0 slack-scroll">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-[#64748B] text-sm">
            No messages yet — type a request to get started
          </div>
        ) : (
          messages.map(msg => (
            <SlackMessage
              key={msg.id}
              author={msg.author}
              authorName={msg.author_name}
              text={msg.text}
              timestamp={msg.timestamp}
              buttons={msg.buttons}
              onButtonClick={action => onButtonClick?.(action, requestId)}
              isTyping={msg.is_typing}
            />
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  )
}
