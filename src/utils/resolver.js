import { simulateProcessing } from './simulate'
import { MOCK_API_RESPONSES, VPN_DECISION_TREE, FILE_ACCESS_STEPS } from '../data/mockData'

export async function resolveRequest(classified) {
  if (classified.confidence < 0.7 || classified.category === 'unknown') {
    await simulateProcessing(600)
    return {
      request_id: classified.request_id,
      strategy: 'escalate',
      steps_taken: ['Confidence below threshold — escalating to IT team'],
      outcome: 'failed',
      resolution_message: "I've logged this request. I'm not able to handle this automatically — I'm pinging the IT team now with your request details.",
    }
  }

  if (classified.category === 'password_reset') {
    await simulateProcessing(1200)
    const resp = MOCK_API_RESPONSES.password_reset
    return {
      request_id: classified.request_id,
      strategy: 'api_action',
      steps_taken: ['Called Okta password reset API', 'Generated temporary password'],
      outcome: 'resolved',
      resolution_message: resp.message,
    }
  }

  if (classified.category === 'software_provisioning') {
    await simulateProcessing(1200)
    const software = classified.extracted_details?.software || 'default'
    const resp = MOCK_API_RESPONSES.software_provisioning[software] || MOCK_API_RESPONSES.software_provisioning.default
    if (!resp.success) {
      return {
        request_id: classified.request_id,
        strategy: 'escalate',
        steps_taken: ['Attempted software lookup — not in provisioning catalog'],
        outcome: 'failed',
        resolution_message: "I've logged this as a ticket. I'm not able to provision that software automatically — I'm escalating to the IT team.",
      }
    }
    return {
      request_id: classified.request_id,
      strategy: 'api_action',
      steps_taken: ['Checked software provisioning catalog', 'Assigned license via JAMF'],
      outcome: 'resolved',
      resolution_message: resp.message,
    }
  }

  // vpn_failure and file_access — start guided flow
  if (classified.category === 'vpn_failure') {
    return {
      request_id: classified.request_id,
      strategy: 'guided_flow',
      steps_taken: ['Started VPN troubleshooting flow'],
      outcome: 'needs_confirmation',
      resolution_message: VPN_DECISION_TREE.step0.question,
      guided_flow_steps: [VPN_DECISION_TREE.step0],
    }
  }

  if (classified.category === 'file_access') {
    return {
      request_id: classified.request_id,
      strategy: 'guided_flow',
      steps_taken: ['Started file access troubleshooting flow'],
      outcome: 'needs_confirmation',
      resolution_message: FILE_ACCESS_STEPS[0],
      guided_flow_steps: [{ question: FILE_ACCESS_STEPS[0] }],
    }
  }

  // fallback
  return {
    request_id: classified.request_id,
    strategy: 'escalate',
    steps_taken: ['Unknown category'],
    outcome: 'failed',
    resolution_message: "I'm not sure how to handle this request. I'm escalating to the IT team.",
  }
}

export function advanceGuidedFlow(step, userReply, category) {
  const reply = userReply.toLowerCase()

  if (category === 'vpn_failure') {
    if (step === 0) {
      // Asked OS
      const isMac = reply.includes('mac')
      return {
        isQuestion: true,
        question: isMac ? VPN_DECISION_TREE.step1_mac.question : VPN_DECISION_TREE.step1_win.question,
        options: isMac ? VPN_DECISION_TREE.step1_mac.options : VPN_DECISION_TREE.step1_win.options,
        context: { os: isMac ? 'mac' : 'win' },
      }
    }
    if (step === 1) {
      // Asked error code
      if (reply.includes('619')) return { isQuestion: false, ...VPN_DECISION_TREE.resolve_win_619 }
      if (reply.includes('800')) return { isQuestion: false, ...VPN_DECISION_TREE.resolve_win_800 }
      if (reply.includes('other')) return { isQuestion: false, ...VPN_DECISION_TREE.resolve_win_other }
      if (reply.includes('no') || reply.includes('just drops') || reply.includes('drops')) return { isQuestion: false, ...VPN_DECISION_TREE.resolve_mac_noerror }
      return { isQuestion: false, ...VPN_DECISION_TREE.resolve_mac_error }
    }
  }

  if (category === 'file_access') {
    if (step < FILE_ACCESS_STEPS.length - 1) {
      return { isQuestion: true, question: FILE_ACCESS_STEPS[step + 1], options: [] }
    }
    return {
      isQuestion: false,
      message: "If you're still unable to access the file, please ask your manager to submit an access request through the IT portal. A ticket has been created for this.",
      outcome: 'resolved',
    }
  }

  return { isQuestion: false, message: "I'll escalate this to IT.", outcome: 'failed' }
}
