import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ClerkProvider, SignIn, SignUp } from '@clerk/clerk-react'
import HomePage from './pages/HomePage'
import IntakeFormPage from './pages/IntakeFormPage'
import ConfirmationPage from './pages/ConfirmationPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import ProtectedRoute from './components/auth/ProtectedRoute'

// Get Clerk publishable key from environment
const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/intake" element={<IntakeFormPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      
      {/* Auth Routes */}
      <Route path="/sign-in/*" element={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
        </div>
      } />
      <Route path="/sign-up/*" element={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
        </div>
      } />
      
      {/* Protected Admin Routes */}
      <Route path="/admin/*" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

function App() {
  // If Clerk is not configured, render without it
  if (!clerkPubKey) {
    console.warn('Clerk publishable key not found. Auth features disabled.')
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/intake" element={<IntakeFormPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/admin/*" element={
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
              <div className="text-center p-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-4">Auth Not Configured</h1>
                <p className="text-slate-600">Please set VITE_CLERK_PUBLISHABLE_KEY in your .env file.</p>
              </div>
            </div>
          } />
        </Routes>
      </BrowserRouter>
    )
  }

  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ClerkProvider>
  )
}

export default App
