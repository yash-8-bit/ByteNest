
import { GoogleOAuthProvider } from '@react-oauth/google'
import Home from './pages/Home'
import { Route, Routes } from 'react-router'
import Dashboard from './pages/Dashboard'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import SharedAsset from './pages/SharedAsset'

function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <Toaster
        toastOptions={{
          success: {
            iconTheme: {
              primary: 'blue',
              secondary: "white"
            }
          }
        }}
      />
      <AuthProvider>
        <Routes>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="shared/:token"element={<SharedAsset />} />

        </Routes>
      </AuthProvider>
    </GoogleOAuthProvider>
  )
}

export default App