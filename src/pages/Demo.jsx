import { useState } from 'react'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import Button from '../components/Button'
import Badge from '../components/Badge'
import SlackThread from '../components/SlackThread'
import useRequestFlow from '../hooks/useRequestFlow'
import { PRESET_SCENARIOS } from '../data/mockData'
import { useTickets } from '../context/TicketContext'

const CATEGORY_LABELS = {
  password_reset: 'Password Reset',
  vpn_failure: 'VPN Failure',
  software_provisioning: 'Software Provisioning',
  file_access: 'File Access',
  unknown: 'Unknown',
}

export default function Demo() {
  const { addTicket, updateTicket } = useTickets()
  const [escalationDismissed, setEscalationDismissed] = useState(false)

  const {
    status,
    inputText,
    setInputText,
    classifiedRequest,
    conversationMessages,
    escalationDM,
    currentTicketId,
    submitRequest,
    handleButtonClick,
    handleGuidedReply,
    reset,
  } = useRequestFlow()

  function handleReset() {
    setEscalationDismissed(false)
    reset()
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main className="pt-14 px-6 py-8 max-w-7xl mx-auto page-enter">
        <h1 className="text-3xl font-bold text-[#0F172A]">Live Demo</h1>
        <p className="text-[#64748B] mt-1 mb-8">See ResolveBot handle IT requests in real-time</p>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          style={{ height: 'calc(100vh - 220px)', minHeight: '500px' }}
        >
          {/* Left Panel */}
          <div className="flex flex-col gap-4 overflow-y-auto">
            {/* Input card */}
            <Card className="flex-shrink-0">
              <h2 className="text-base font-semibold text-[#0F172A] mb-3">Employee Request</h2>

              {/* Preset chips */}
              <div className="flex flex-wrap gap-2 mb-3">
                {PRESET_SCENARIOS.map(scenario => (
                  <button
                    key={scenario.id}
                    onClick={() => setInputText(scenario.text)}
                    className="px-3 py-1 text-xs rounded-full bg-[#F1F5F9] text-[#64748B] hover:bg-[#DBEAFE] hover:text-[#2563EB] transition-colors border border-[#E2E8F0]"
                  >
                    {scenario.label}
                  </button>
                ))}
              </div>

              {/* Textarea */}
              <textarea
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Type an IT support request... (or select a preset above)"
                disabled={status !== 'idle'}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] text-[#0F172A] placeholder-[#64748B] resize-none focus:outline-none focus:ring-2 focus:ring-[#2563EB] disabled:opacity-50"
              />

              {/* Guided flow reply input */}
              {status === 'guided_flow' && (
                <div className="mt-3">
                  <input
                    type="text"
                    placeholder="Type your reply..."
                    onKeyDown={e => {
                      if (e.key === 'Enter' && e.target.value.trim()) {
                        handleGuidedReply(e.target.value.trim(), addTicket, updateTicket)
                        e.target.value = ''
                      }
                    }}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <p className="text-xs text-[#64748B] mt-1">Press Enter to reply</p>
                </div>
              )}

              <div className="flex gap-2 mt-3">
                <Button
                  variant="primary"
                  onClick={() => submitRequest(inputText, addTicket, updateTicket)}
                  disabled={!inputText.trim() || status !== 'idle'}
                  loading={status === 'classifying' || status === 'resolving'}
                  className="flex-1"
                >
                  Send Request
                </Button>
                {status !== 'idle' && (
                  <Button variant="secondary" onClick={handleReset}>
                    Try Another
                  </Button>
                )}
              </div>
            </Card>

            {/* Classification result */}
            {classifiedRequest && (
              <Card padding="sm" className="page-enter">
                <h3 className="text-sm font-semibold text-[#64748B] uppercase tracking-wide mb-2">
                  Classification Result
                </h3>
                <div className="flex items-center gap-3 mb-2">
                  <Badge variant={classifiedRequest.category}>
                    {CATEGORY_LABELS[classifiedRequest.category] || classifiedRequest.category}
                  </Badge>
                  <div className="flex-1 bg-[#F1F5F9] rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-[#2563EB]"
                      style={{ width: `${(classifiedRequest.confidence * 100).toFixed(0)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-[#0F172A]">
                    {(classifiedRequest.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                {Object.keys(classifiedRequest.extracted_details).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(classifiedRequest.extracted_details).map(([k, v]) => (
                      <span
                        key={k}
                        className="text-xs bg-[#F1F5F9] text-[#64748B] px-2 py-0.5 rounded font-mono"
                      >
                        {k}: {v}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            )}

            {/* Ticket confirmation */}
            {currentTicketId && (
              <div className="flex items-center gap-2 px-3 py-2 bg-[#D1FAE5] border border-[#059669] rounded-lg text-sm text-[#059669] page-enter">
                <span>&#10003;</span>
                <span>
                  Ticket <span className="font-mono font-bold">{currentTicketId}</span> created for
                  audit trail
                </span>
              </div>
            )}

            {/* Escalation panel */}
            {escalationDM && !escalationDismissed && (
              <Card className="border-[#7C3AED] border-l-4 page-enter">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#7C3AED] mb-1">DM Sent to IT Team</h3>
                    <p className="text-xs text-[#64748B]">To: {escalationDM.to}</p>
                  </div>
                  <button
                    onClick={() => setEscalationDismissed(true)}
                    className="text-[#64748B] hover:text-[#0F172A] text-lg leading-none"
                  >
                    &times;
                  </button>
                </div>
                <div className="mt-2 space-y-1 text-sm">
                  <p>
                    <span className="text-[#64748B]">Requestor:</span> {escalationDM.requestor}
                  </p>
                  <p>
                    <span className="text-[#64748B]">Category:</span> {escalationDM.category}
                  </p>
                  <p>
                    <span className="text-[#64748B]">Ticket:</span>{' '}
                    <span className="font-mono">{escalationDM.ticket_id}</span>
                  </p>
                  {escalationDM.steps_attempted?.length > 0 && (
                    <p className="text-[#64748B] text-xs">
                      Attempted: {escalationDM.steps_attempted.join(', ')}
                    </p>
                  )}
                </div>
              </Card>
            )}
          </div>

          {/* Right Panel: Slack Thread */}
          <SlackThread
            messages={conversationMessages}
            onButtonClick={(action) => handleButtonClick(action, addTicket, updateTicket)}
            requestId={classifiedRequest?.request_id || ''}
          />
        </div>
      </main>
    </div>
  )
}
