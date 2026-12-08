
import { GoogleOAuthProvider } from '@react-oauth/google'
import Home from './pages/Home'
import { Route, Routes } from 'react-router'
import Dashboard from './pages/Dashboard'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <Toaster />
      <Routes>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />

      </Routes>

    </GoogleOAuthProvider>
  )
}

export default App