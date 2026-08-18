import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import TabNav from './components/TabNav.jsx'
import Profile from './pages/Profile.jsx'
import CoverageOverview from './pages/CoverageOverview.jsx'

const CURRENT_USER_ID = 1

export default function App() {
  return (
    <BrowserRouter>
      <div className="phone-shell">
        <div className="phone-screen">
          <Routes>
            <Route path="/" element={<Navigate to="/coverage" replace />} />
            <Route
              path="/coverage"
              element={<CoverageOverview userId={CURRENT_USER_ID} />}
            />
            <Route
              path="/profile"
              element={<Profile userId={CURRENT_USER_ID} />}
            />
          </Routes>
          <TabNav />
        </div>
      </div>
    </BrowserRouter>
  )
}
