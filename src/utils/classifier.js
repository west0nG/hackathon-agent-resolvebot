// Keyword-based mock classifier
const CATEGORY_KEYWORDS = {
  password_reset: ['password', 'login', 'log in', 'sign in', 'cant access', "can't access", 'locked out', 'reset', 'credentials', 'authentication', 'account locked'],
  vpn_failure: ['vpn', 'virtual private network', 'disconnects', 'disconnecting', 'network', 'tunnel', 'remote access', 'error 619', 'error 800'],
  software_provisioning: ['install', 'software', 'license', 'app', 'application', 'provision', 'access to', 'need zoom', 'need slack', 'need teams', 'download'],
  file_access: ['file', 'folder', 'drive', 'sharepoint', 'shared', 'permission', 'access denied', 'cant open', "can't open", 'document', 'storage'],
}

export function classifyRequest(text) {
  const lower = text.toLowerCase()
  const scores = {}

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const matchCount = keywords.filter(kw => lower.includes(kw)).length
    if (matchCount > 0) {
      scores[category] = 0.5 + Math.min((matchCount / keywords.length) * 0.5 * 5, 0.47)
    }
  }

  // Find best category
  let bestCategory = 'unknown'
  let bestScore = 0
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score
      bestCategory = cat
    }
  }

  if (bestScore < 0.5) {
    bestCategory = 'unknown'
    bestScore = 0.3
  }

  // Extract details
  const extracted_details = {}
  const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i)
  if (emailMatch) extracted_details.account_email = emailMatch[0]

  const softwareMatch = text.match(/(?:install|need|access|use)\s+([A-Z][a-zA-Z]+)/i)
  if (softwareMatch && bestCategory === 'software_provisioning') {
    extracted_details.software = softwareMatch[1].toLowerCase()
  }

  const errorCodeMatch = text.match(/\b(6\d{2}|8\d{2})\b/)
  if (errorCodeMatch) extracted_details.error_code = errorCodeMatch[0]

  const osMatch = text.match(/\b(mac|windows|win|linux)\b/i)
  if (osMatch) extracted_details.os = osMatch[0].toLowerCase() === 'win' ? 'windows' : osMatch[0].toLowerCase()

  return {
    request_id: 'req_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    user_id: 'U_DEMO',
    user_name: 'Demo User',
    channel_id: 'C_ITHELP',
    thread_ts: String(Date.now() / 1000),
    category: bestCategory,
    confidence: Math.min(bestScore, 0.97),
    extracted_details,
  }
}
