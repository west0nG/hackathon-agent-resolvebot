import { createContext, useContext, useState } from 'react'
import { SEED_TICKETS } from '../data/mockData'

const TicketContext = createContext()

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(SEED_TICKETS)

  function addTicket(ticket) {
    setTickets(prev => [ticket, ...prev])
  }

  function updateTicket(id, patch) {
    setTickets(prev => prev.map(t => t.ticket_id === id ? { ...t, ...patch } : t))
  }

  return (
    <TicketContext.Provider value={{ tickets, addTicket, updateTicket }}>
      {children}
    </TicketContext.Provider>
  )
}

export function useTickets() {
  return useContext(TicketContext)
}
