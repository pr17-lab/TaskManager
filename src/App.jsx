import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import DashboardPage from './pages/Dashboard'
import CompletedPage from './pages/CompletedPage'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/completed" element={<CompletedPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App