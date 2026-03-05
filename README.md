# ResolveBot

> Built by Hackathon Agents

## What is this?

**ResolveBot** is a Slack-native AI agent that helps Level 1 IT helpdesk technicians at mid-size companies automatically handle repetitive Tier-1 requests — password resets, VPN failures, and software

## Solution

IT technicians reclaim 40–50% of their workday by eliminating manual handling of repetitive Tier-1 requests. Every Slack request is either auto-resolved without human intervention or escalated with full context pre-attached — and every request generates an audit ticket stub, eliminating the shadow pipeline compliance risk.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **UI**: Tailwind CSS (via @tailwindcss/vite plugin)
- **Router**: react-router-dom v6
- **Additional Dependencies**:
  - `lucide-react` — icon set for status icons, category badges, escalation indicators
  - `date-fns` — formatting ticket timestamps (ISO 8601 → "2 minutes ago", "Today 10:32 AM")
  - `clsx` — conditional className composition for status badges and button states
- **AI/API Strategy**: All Slack interactions, API calls (Okta, JAMF), and classification are fully mocked. A `simulateProcessing(ms)` utility wraps `setTimeout` in a Promise to add realistic delays (800–2000ms). Mock classification uses keyword matching against the request text. No real API calls anywhere.

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
demo/
├── src/
│   ├── components/
│   │   ├── Badge.jsx              # Status/category pill badge
│   │   ├── Button.jsx             # Primary/secondary/danger button
│   │   ├── Card.jsx               # Surface card wrapper with shadow
│   │   ├── StatCard.jsx           # Dashboard metric card (number + label + trend)
│   │   ├── TicketRow.jsx          # Single row in the ticket table
│   │   ├── SlackMessage.jsx       # Simulated Slack message bubble
│   │   ├── SlackThread.jsx        # Full simulated Slack thread with bot replies
│   │   ├── CategoryBreakdown.jsx  # Bar chart of requests by category
│   │   └── Navbar.jsx             # Top nav with logo and page links
│   ├── pages/
│   │   ├── Dashboard.jsx          # IT admin view: stats, ticket table, category breakdown
│   │   ├── Demo.jsx               # Live demo: employee types request, bot responds in real-time
│   │   └── Tickets.jsx            # Full ticket list with filtering by status/category
│   ├── data/
│   │   └── mockData.js            # Seed tickets, mock Slack messages, API stub responses
│   ├── hooks/
│   │   └── useRequestFlow.js      # State machine for the Demo page request lifecycle
│   ├── utils/
│   │   ├── classifier.js          # Keyword-based mock classifier returning ClassifiedRequest
│   │   ├── resolver.js            # Mock resolution engine: picks strategy, returns ResolutionAttempt
│   │   └── simulate.js            # simulateProcessing(ms) delay helper
│   ├── App.jsx                    # Router setup with three routes
│   ├── main.jsx                   # Entry point, renders App
│   └── index.css                  # Tailwind directives
├── index.html
├── package.json
└── vite.config.js
```

---

*This project was built autonomously by Hackathon Agents — an AI system that discovers problems, designs products, and builds demos without human intervention.*
