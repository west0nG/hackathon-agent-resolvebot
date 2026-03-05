export const VPN_DECISION_TREE = {
  step0: { question: "Are you on Windows or Mac?", options: ["Windows", "Mac"], key: "os" },
  step1_mac: { question: "Are you seeing a specific error code?", options: ["Yes — type it below", "No, it just drops"], key: "error_code" },
  step1_win: { question: "Is the VPN client showing error 619, 800, or something else?", options: ["619", "800", "Other"], key: "error_code" },
  resolve_mac_noerror: { message: "Try switching from IKEv2 to L2TP in your VPN client:\n1. Open System Settings → VPN\n2. Edit your VPN connection\n3. Change protocol to L2TP/IPSec\n4. Reconnect", outcome: "resolved" },
  resolve_mac_error: { message: "That error usually means an authentication timeout. Try: 1) Disconnect and reconnect. 2) If that fails, forget the VPN profile and re-add it.", outcome: "resolved" },
  resolve_win_619: { message: "Error 619 is a port block. Fix: 1) Open Windows Firewall → Allow an app. 2) Enable both Private and Public for your VPN client. 3) Reconnect.", outcome: "resolved" },
  resolve_win_800: { message: "Error 800 means the VPN server is unreachable. Try: 1) Check your internet connection. 2) Confirm VPN server address with IT. 3) Temporarily disable firewall to test.", outcome: "resolved" },
  resolve_win_other: { message: "I don't have a fix for that error code. I'm escalating to IT with your details.", outcome: "failed" },
}

export const FILE_ACCESS_STEPS = [
  "First, verify you're logged in with your company account. Go to the file location and check if you're signed in at the top-right corner.",
  "If you're signed in but still can't access, check if the file owner has shared it with you. Ask them to verify sharing permissions in the file's settings.",
  "If permissions look correct but access is still denied, it may be a sync issue. Try signing out and back in, or clearing your browser cache and trying again.",
]

export const MOCK_API_RESPONSES = {
  password_reset: { success: true, temp_password: "Acm3#Reset!", message: "Password reset successfully. Temporary password: **Acm3#Reset!** — you'll be prompted to change it on next login." },
  software_provisioning: {
    zoom: { success: true, message: "Zoom license assigned. Check your email for the activation link within 5 minutes." },
    slack: { success: true, message: "Slack workspace invite sent to your registered email." },
    teams: { success: true, message: "Microsoft Teams license assigned to your account. Sign in at teams.microsoft.com." },
    default: { success: false, message: null },
  },
}

export const PRESET_SCENARIOS = [
  { id: "preset_pwd", label: "Password Reset", text: "Hi, my password stopped working and I can't log in to my account. My email is marcus@acme.com", expectedCategory: "password_reset" },
  { id: "preset_vpn", label: "VPN Issue", text: "VPN keeps dropping every 10 minutes on my Mac, no error code just disconnects", expectedCategory: "vpn_failure" },
  { id: "preset_sw", label: "Software Request", text: "Can you install Zoom on my machine? I have a client call tomorrow and it's not showing up", expectedCategory: "software_provisioning" },
  { id: "preset_unknown", label: "Escalation Demo", text: "My Figma license isn't showing up in the app and I need it for a design review this afternoon", expectedCategory: "unknown" },
]

// Helper to generate ISO timestamps spread over last 8 hours from 2026-03-04T08:00:00Z
function makeTimestamp(hoursAgo, minutesOffset = 0) {
  const base = new Date("2026-03-04T08:00:00Z")
  base.setMinutes(base.getMinutes() - hoursAgo * 60 - minutesOffset)
  return base.toISOString()
}

function makeSlackId(n) {
  return "U" + String(n).padStart(9, "0")
}

export const SEED_TICKETS = [
  // password_reset — 21 tickets (18 resolved via api_action, 3 escalated/failed)
  { ticket_id: "TKT-0001", created_at: makeTimestamp(0, 5), requestor: "Sarah Kim", requestor_slack_id: makeSlackId(1), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0002", created_at: makeTimestamp(0, 12), requestor: "James Okafor", requestor_slack_id: makeSlackId(2), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0003", created_at: makeTimestamp(0, 20), requestor: "Priya Nair", requestor_slack_id: makeSlackId(3), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0004", created_at: makeTimestamp(1, 5), requestor: "Tom Brennan", requestor_slack_id: makeSlackId(4), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0005", created_at: makeTimestamp(1, 15), requestor: "Liu Wei", requestor_slack_id: makeSlackId(5), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0006", created_at: makeTimestamp(1, 25), requestor: "Anna Petrova", requestor_slack_id: makeSlackId(6), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0007", created_at: makeTimestamp(2, 0), requestor: "Marcus Lee", requestor_slack_id: makeSlackId(7), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0008", created_at: makeTimestamp(2, 10), requestor: "Rachel Torres", requestor_slack_id: makeSlackId(8), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0009", created_at: makeTimestamp(2, 20), requestor: "David Nguyen", requestor_slack_id: makeSlackId(9), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: false },
  { ticket_id: "TKT-0010", created_at: makeTimestamp(3, 0), requestor: "Fatima Al-Hassan", requestor_slack_id: makeSlackId(10), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0011", created_at: makeTimestamp(3, 15), requestor: "Carlos Rivera", requestor_slack_id: makeSlackId(11), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0012", created_at: makeTimestamp(3, 30), requestor: "Yuki Tanaka", requestor_slack_id: makeSlackId(12), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0013", created_at: makeTimestamp(4, 0), requestor: "Ben Osei", requestor_slack_id: makeSlackId(13), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0014", created_at: makeTimestamp(4, 20), requestor: "Maya Patel", requestor_slack_id: makeSlackId(14), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0015", created_at: makeTimestamp(4, 40), requestor: "Alex Kowalski", requestor_slack_id: makeSlackId(15), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0016", created_at: makeTimestamp(5, 5), requestor: "Nina Johansson", requestor_slack_id: makeSlackId(16), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0017", created_at: makeTimestamp(5, 25), requestor: "Omar Farooq", requestor_slack_id: makeSlackId(17), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0018", created_at: makeTimestamp(5, 45), requestor: "Chloe Martin", requestor_slack_id: makeSlackId(18), category: "password_reset", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  // 3 escalated password_reset
  { ticket_id: "TKT-0019", created_at: makeTimestamp(6, 10), requestor: "Jake Burns", requestor_slack_id: makeSlackId(19), category: "password_reset", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
  { ticket_id: "TKT-0020", created_at: makeTimestamp(6, 30), requestor: "Layla Ahmed", requestor_slack_id: makeSlackId(20), category: "password_reset", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
  { ticket_id: "TKT-0021", created_at: makeTimestamp(6, 50), requestor: "Sam Chen", requestor_slack_id: makeSlackId(21), category: "password_reset", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },

  // vpn_failure — 11 tickets (8 resolved via guided_flow, 3 escalated/failed)
  { ticket_id: "TKT-0022", created_at: makeTimestamp(0, 8), requestor: "Rosa Fernandez", requestor_slack_id: makeSlackId(22), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0023", created_at: makeTimestamp(0, 18), requestor: "Tyler Walsh", requestor_slack_id: makeSlackId(23), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0024", created_at: makeTimestamp(1, 10), requestor: "Kofi Mensah", requestor_slack_id: makeSlackId(24), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0025", created_at: makeTimestamp(2, 5), requestor: "Amara Diallo", requestor_slack_id: makeSlackId(25), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0026", created_at: makeTimestamp(3, 10), requestor: "Sarah Kim", requestor_slack_id: makeSlackId(1), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0027", created_at: makeTimestamp(4, 5), requestor: "Marcus Lee", requestor_slack_id: makeSlackId(7), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: false },
  { ticket_id: "TKT-0028", created_at: makeTimestamp(5, 15), requestor: "Priya Nair", requestor_slack_id: makeSlackId(3), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0029", created_at: makeTimestamp(6, 0), requestor: "David Nguyen", requestor_slack_id: makeSlackId(9), category: "vpn_failure", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  // 3 escalated vpn_failure
  { ticket_id: "TKT-0030", created_at: makeTimestamp(6, 20), requestor: "James Okafor", requestor_slack_id: makeSlackId(2), category: "vpn_failure", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
  { ticket_id: "TKT-0031", created_at: makeTimestamp(7, 10), requestor: "Liu Wei", requestor_slack_id: makeSlackId(5), category: "vpn_failure", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
  { ticket_id: "TKT-0032", created_at: makeTimestamp(7, 30), requestor: "Anna Petrova", requestor_slack_id: makeSlackId(6), category: "vpn_failure", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },

  // software_provisioning — 9 tickets (7 resolved, 2 escalated/failed)
  { ticket_id: "TKT-0033", created_at: makeTimestamp(0, 15), requestor: "Ben Osei", requestor_slack_id: makeSlackId(13), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0034", created_at: makeTimestamp(1, 30), requestor: "Rachel Torres", requestor_slack_id: makeSlackId(8), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0035", created_at: makeTimestamp(2, 15), requestor: "Yuki Tanaka", requestor_slack_id: makeSlackId(12), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0036", created_at: makeTimestamp(3, 20), requestor: "Tom Brennan", requestor_slack_id: makeSlackId(4), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0037", created_at: makeTimestamp(4, 10), requestor: "Omar Farooq", requestor_slack_id: makeSlackId(17), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0038", created_at: makeTimestamp(5, 0), requestor: "Nina Johansson", requestor_slack_id: makeSlackId(16), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0039", created_at: makeTimestamp(5, 30), requestor: "Chloe Martin", requestor_slack_id: makeSlackId(18), category: "software_provisioning", resolution_strategy: "api_action", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: false },
  // 2 escalated software_provisioning
  { ticket_id: "TKT-0040", created_at: makeTimestamp(6, 40), requestor: "Alex Kowalski", requestor_slack_id: makeSlackId(15), category: "software_provisioning", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
  { ticket_id: "TKT-0041", created_at: makeTimestamp(7, 0), requestor: "Maya Patel", requestor_slack_id: makeSlackId(14), category: "software_provisioning", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },

  // file_access — 6 tickets (5 resolved via guided_flow, 1 escalated/failed)
  { ticket_id: "TKT-0042", created_at: makeTimestamp(1, 0), requestor: "Fatima Al-Hassan", requestor_slack_id: makeSlackId(10), category: "file_access", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0043", created_at: makeTimestamp(2, 30), requestor: "Carlos Rivera", requestor_slack_id: makeSlackId(11), category: "file_access", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0044", created_at: makeTimestamp(3, 40), requestor: "Layla Ahmed", requestor_slack_id: makeSlackId(20), category: "file_access", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0045", created_at: makeTimestamp(4, 50), requestor: "Kofi Mensah", requestor_slack_id: makeSlackId(24), category: "file_access", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: true },
  { ticket_id: "TKT-0046", created_at: makeTimestamp(5, 50), requestor: "Rosa Fernandez", requestor_slack_id: makeSlackId(22), category: "file_access", resolution_strategy: "guided_flow", outcome: "resolved", escalated: false, slack_thread_url: "#it-help", user_confirmed_resolved: false },
  // 1 escalated file_access
  { ticket_id: "TKT-0047", created_at: makeTimestamp(7, 20), requestor: "Tyler Walsh", requestor_slack_id: makeSlackId(23), category: "file_access", resolution_strategy: "escalate", outcome: "failed", escalated: true, slack_thread_url: "#it-help", user_confirmed_resolved: null },
]
