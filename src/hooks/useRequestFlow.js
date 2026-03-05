import { useState, useCallback } from 'react'
import { classifyRequest } from '../utils/classifier'
import { resolveRequest, advanceGuidedFlow } from '../utils/resolver'
import { simulateProcessing } from '../utils/simulate'
import { generateSlackTimestamp } from '../utils/format'

function makeId() {
  return 'msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5)
}

function makeMsg(overrides) {
  return {
    id: makeId(),
    author: 'bot',
    author_name: 'ResolveBot',
    text: '',
    timestamp: generateSlackTimestamp(),
    is_typing: false,
    ...overrides,
  }
}

const INITIAL_STATE = {
  status: 'idle',
  inputText: '',
  classifiedRequest: null,
  resolutionAttempt: null,
  conversationMessages: [],
  guidedFlowStep: 0,
  guidedFlowContext: {},
  escalationSent: false,
  escalationDM: null,
  currentTicketId: null,
}

export default function useRequestFlow() {
  const [status, setStatus] = useState('idle')
  const [inputText, setInputText] = useState('')
  const [classifiedRequest, setClassifiedRequest] = useState(null)
  const [resolutionAttempt, setResolutionAttempt] = useState(null)
  const [conversationMessages, setConversationMessages] = useState([])
  const [guidedFlowStep, setGuidedFlowStep] = useState(0)
  const [guidedFlowContext, setGuidedFlowContext] = useState({})
  const [escalationSent, setEscalationSent] = useState(false)
  const [escalationDM, setEscalationDM] = useState(null)
  const [currentTicketId, setCurrentTicketId] = useState(null)

  const addMessage = useCallback((msg) => {
    setConversationMessages(prev => [...prev, msg])
  }, [])

  const removeTypingAndAdd = useCallback((typingId, newMsg) => {
    setConversationMessages(prev => {
      const filtered = prev.filter(m => m.id !== typingId)
      return newMsg ? [...filtered, newMsg] : filtered
    })
  }, [])

  const submitRequest = useCallback(async (text, addTicket, updateTicket) => {
    if (!text.trim() || status !== 'idle') return

    // 1. Set classifying, add employee message
    setStatus('classifying')
    const employeeMsg = makeMsg({
      id: makeId(),
      author: 'employee',
      author_name: 'Demo User',
      text,
      timestamp: generateSlackTimestamp(),
    })
    setConversationMessages([employeeMsg])

    // 2. Bot typing
    const typingId1 = 'typing_' + Date.now()
    addMessage(makeMsg({ id: typingId1, is_typing: true, timestamp: generateSlackTimestamp() }))

    await simulateProcessing(800)

    // 3. Classify
    const classified = classifyRequest(text)
    setClassifiedRequest(classified)

    // 4. Remove typing, add classification ack
    const ackMsg = makeMsg({
      text: `Got it — I'm classifying this as **${classified.category.replace(/_/g, ' ')}** (${(classified.confidence * 100).toFixed(0)}% confidence). Let me look into this for you.`,
      timestamp: generateSlackTimestamp(),
    })
    removeTypingAndAdd(typingId1, ackMsg)

    // 5. Create ticket stub
    const ticketIndex = Date.now() % 10000
    const ticketId = 'TKT-' + String(ticketIndex).padStart(4, '0')
    setCurrentTicketId(ticketId)
    addTicket({
      ticket_id: ticketId,
      created_at: new Date().toISOString(),
      requestor: 'Demo User',
      requestor_slack_id: 'U_DEMO',
      category: classified.category,
      resolution_strategy: null,
      outcome: 'pending',
      escalated: false,
      slack_thread_url: '#it-help',
      user_confirmed_resolved: null,
    })

    // 6. Resolving — add typing
    setStatus('resolving')
    const typingId2 = 'typing_' + (Date.now() + 1)
    setConversationMessages(prev => [...prev, makeMsg({ id: typingId2, is_typing: true, timestamp: generateSlackTimestamp() })])

    // 7. Resolve
    const resolution = await resolveRequest(classified)
    setResolutionAttempt(resolution)

    // 8. Remove typing
    if (resolution.outcome === 'resolved') {
      const resolveMsg = makeMsg({
        text: resolution.resolution_message,
        timestamp: generateSlackTimestamp(),
        buttons: [
          { label: 'All set!', action: 'confirmed_resolved', variant: 'primary' },
          { label: 'Still having issues', action: 'still_broken', variant: 'secondary' },
        ],
      })
      removeTypingAndAdd(typingId2, resolveMsg)
      updateTicket(ticketId, { outcome: 'resolved', resolution_strategy: resolution.strategy })
      setStatus('awaiting_confirmation')
    } else if (resolution.outcome === 'needs_confirmation') {
      const step = resolution.guided_flow_steps?.[0]
      const buttons = step?.options?.map(opt => ({ label: opt, action: opt.toLowerCase(), variant: 'secondary' })) || []
      const questionMsg = makeMsg({
        text: resolution.resolution_message,
        timestamp: generateSlackTimestamp(),
        buttons,
      })
      removeTypingAndAdd(typingId2, questionMsg)
      setStatus('guided_flow')
    } else {
      // failed / escalate
      const escalateMsg = makeMsg({
        text: resolution.resolution_message,
        timestamp: generateSlackTimestamp(),
      })
      removeTypingAndAdd(typingId2, escalateMsg)

      const dm = {
        to: 'Alex Chen (IT Team)',
        requestor: 'Demo User',
        category: classified.category,
        ticket_id: ticketId,
        steps_attempted: resolution.steps_taken || [],
      }
      setEscalationDM(dm)
      setEscalationSent(true)
      updateTicket(ticketId, { outcome: 'failed', escalated: true, resolution_strategy: 'escalate' })
      setStatus('escalated')
    }
  }, [status, addMessage, removeTypingAndAdd])

  const handleButtonClick = useCallback(async (action, addTicket, updateTicket) => {
    if (action === 'confirmed_resolved') {
      if (currentTicketId) updateTicket(currentTicketId, { user_confirmed_resolved: true })
      const msg = makeMsg({
        text: "Glad that's sorted! Have a great day.",
        timestamp: generateSlackTimestamp(),
      })
      addMessage(msg)
      setStatus('resolved')
    } else if (action === 'still_broken') {
      const escalateMsg = makeMsg({
        text: "No worries — I'm escalating this to a human IT agent now. They'll reach out shortly.",
        timestamp: generateSlackTimestamp(),
      })
      addMessage(escalateMsg)

      if (currentTicketId) updateTicket(currentTicketId, { escalated: true, outcome: 'failed' })

      const dm = {
        to: 'Alex Chen (IT Team)',
        requestor: 'Demo User',
        category: classifiedRequest?.category || 'unknown',
        ticket_id: currentTicketId,
        steps_attempted: resolutionAttempt?.steps_taken || [],
      }
      setEscalationDM(dm)
      setEscalationSent(true)
      setStatus('escalated')
    } else {
      // Option button from guided flow — treat as text reply
      handleGuidedReply(action, addTicket, updateTicket)
    }
  }, [currentTicketId, classifiedRequest, resolutionAttempt, addMessage])

  const handleGuidedReply = useCallback(async (text, addTicket, updateTicket) => {
    // Add employee message
    const employeeMsg = makeMsg({
      id: makeId(),
      author: 'employee',
      author_name: 'Demo User',
      text,
      timestamp: generateSlackTimestamp(),
    })
    setConversationMessages(prev => [...prev, employeeMsg])

    // Add bot typing
    const typingId = 'typing_' + Date.now()
    setConversationMessages(prev => [...prev, makeMsg({ id: typingId, is_typing: true, timestamp: generateSlackTimestamp() })])

    await simulateProcessing(900)

    const result = advanceGuidedFlow(guidedFlowStep, text, classifiedRequest?.category)

    if (result.isQuestion) {
      const buttons = result.options?.filter(Boolean).map(opt => ({
        label: opt,
        action: opt.toLowerCase(),
        variant: 'secondary',
      })) || []
      const questionMsg = makeMsg({
        text: result.question,
        timestamp: generateSlackTimestamp(),
        buttons,
      })
      setConversationMessages(prev => {
        const filtered = prev.filter(m => m.id !== typingId)
        return [...filtered, questionMsg]
      })
      setGuidedFlowStep(prev => prev + 1)
      if (result.context) setGuidedFlowContext(prev => ({ ...prev, ...result.context }))
    } else {
      const resolutionMsg = makeMsg({
        text: result.message,
        timestamp: generateSlackTimestamp(),
        buttons: result.outcome !== 'failed' ? [
          { label: 'Fixed it!', action: 'confirmed_resolved', variant: 'primary' },
          { label: 'Still broken', action: 'still_broken', variant: 'secondary' },
        ] : undefined,
      })
      setConversationMessages(prev => {
        const filtered = prev.filter(m => m.id !== typingId)
        return [...filtered, resolutionMsg]
      })

      if (result.outcome === 'failed') {
        if (currentTicketId) updateTicket(currentTicketId, { escalated: true, outcome: 'failed', resolution_strategy: 'escalate' })
        const dm = {
          to: 'Alex Chen (IT Team)',
          requestor: 'Demo User',
          category: classifiedRequest?.category || 'unknown',
          ticket_id: currentTicketId,
          steps_attempted: [],
        }
        setEscalationDM(dm)
        setEscalationSent(true)
        setStatus('escalated')
      } else {
        if (currentTicketId) updateTicket(currentTicketId, { outcome: 'resolved', resolution_strategy: 'guided_flow' })
        setStatus('awaiting_confirmation')
      }
    }
  }, [guidedFlowStep, classifiedRequest, currentTicketId])

  const reset = useCallback(() => {
    setStatus('idle')
    setInputText('')
    setClassifiedRequest(null)
    setResolutionAttempt(null)
    setConversationMessages([])
    setGuidedFlowStep(0)
    setGuidedFlowContext({})
    setEscalationSent(false)
    setEscalationDM(null)
    setCurrentTicketId(null)
  }, [])

  return {
    status,
    inputText,
    setInputText,
    classifiedRequest,
    resolutionAttempt,
    conversationMessages,
    guidedFlowStep,
    guidedFlowContext,
    escalationSent,
    escalationDM,
    currentTicketId,
    submitRequest,
    handleButtonClick,
    handleGuidedReply,
    reset,
  }
}
