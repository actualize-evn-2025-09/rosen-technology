import { Link, useLocation, Navigate } from 'react-router-dom'

interface ConfirmationState {
  referenceNumber: string
  patientName: string
  email: string
}

export default function ConfirmationPage() {
  const location = useLocation()
  const state = location.state as ConfirmationState | null

  // If no state, redirect to home
  if (!state) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img src="/favicon.svg" alt="Rosen Technology" className="h-10" />
              <span className="font-semibold text-slate-900">Rosen Technology</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-8 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            Thank You, {state.patientName}!
          </h1>
          
          <p className="text-lg text-slate-600 mb-8">
            Your intake form has been submitted successfully.
          </p>

          {/* Reference Number */}
          <div className="bg-primary-50 border border-primary-200 rounded-xl p-6 mb-8">
            <p className="text-sm text-primary-600 font-medium mb-2">Your Reference Number</p>
            <p className="text-3xl font-bold text-primary-700 font-mono tracking-wide">
              {state.referenceNumber}
            </p>
            <p className="text-sm text-primary-600 mt-2">
              Please save this number for your records
            </p>
          </div>

          {/* What's Next */}
          <div className="text-left bg-slate-50 rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">What happens next?</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                <span className="text-slate-600">We'll review your information and prepare for your visit.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                <span className="text-slate-600">You'll receive a confirmation email at <strong>{state.email}</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                <span className="text-slate-600">Please bring a valid ID and insurance card (if applicable) to your appointment.</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="border-t border-slate-200 pt-6">
            <p className="text-slate-500 text-sm mb-4">
              Questions? Contact us at{' '}
              <a href="mailto:support@rosen-technology.com" className="text-primary-600 hover:underline">
                support@rosen-technology.com
              </a>
            </p>

            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 text-white font-semibold rounded-xl shadow-lg shadow-primary-600/25 hover:bg-primary-700 transition-all"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
