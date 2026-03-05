import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { TicketProvider } from './context/TicketContext'
import Dashboard from './pages/Dashboard'
import Demo from './pages/Demo'
import Tickets from './pages/Tickets'

export default function App() {
  return (
    <TicketProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/tickets" element={<Tickets />} />
        </Routes>
      </BrowserRouter>
    </TicketProvider>
  )
}
