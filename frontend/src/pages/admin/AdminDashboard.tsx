import { useState, useEffect } from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import { useAuth, useUser, UserButton } from '@clerk/clerk-react'
import { adminApi, setAuthTokenGetter } from '../../lib/api'
import type { IntakeSubmission } from '../../lib/api'

export default function AdminDashboard() {
  const { getToken } = useAuth()
  const { user } = useUser()

  // Set up auth token getter for API calls
  useEffect(() => {
    setAuthTokenGetter(async () => {
      return await getToken()
    })
  }, [getToken])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-3">
                <img src="/favicon.svg" alt="Rosen Technology" className="h-10" />
                <span className="font-semibold text-slate-900">Rosen Technology</span>
              </Link>
              <nav className="hidden md:flex items-center gap-4">
                <Link 
                  to="/admin" 
                  className="text-sm font-medium text-slate-600 hover:text-primary-600 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Submissions
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-600 hidden sm:block">
                {user?.emailAddresses[0]?.emailAddress}
              </span>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route index element={<SubmissionsList />} />
          <Route path="submissions/:id" element={<SubmissionDetail />} />
        </Routes>
      </main>
    </div>
  )
}

function SubmissionsList() {
  const [submissions, setSubmissions] = useState<IntakeSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadSubmissions()
  }, [statusFilter, searchTerm])

  const loadSubmissions = async () => {
    try {
      setLoading(true)
      const response = await adminApi.getSubmissions({
        status: statusFilter || undefined,
        search: searchTerm || undefined,
      })
      setSubmissions(response.data.submissions)
    } catch (err) {
      console.error('Failed to load submissions:', err)
      setError('Failed to load submissions. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      new: 'bg-primary-100 text-primary-700',
      reviewed: 'bg-gold-100 text-gold-700',
      archived: 'bg-slate-100 text-slate-600',
    }
    return styles[status as keyof typeof styles] || styles.new
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-700">{error}</p>
        <button 
          onClick={loadSubmissions}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Patient Submissions</h1>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none"
          >
            <option value="">All Statuses</option>
            <option value="new">New</option>
            <option value="reviewed">Reviewed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="text-slate-500">No submissions found.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Reference</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Patient</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700 hidden md:table-cell">Email</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700 hidden sm:table-cell">Date</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Status</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {submissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-slate-600">
                    {submission.reference_number}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {submission.patient.first_name} {submission.patient.last_name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 hidden md:table-cell">
                    {submission.patient.email}
                  </td>
                  <td className="px-6 py-4 text-slate-600 hidden sm:table-cell">
                    {new Date(submission.submitted_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full capitalize ${getStatusBadge(submission.status)}`}>
                      {submission.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      to={`/admin/submissions/${submission.id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function SubmissionDetail() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">Submission Details</h1>
      <p className="text-slate-600">Submission detail view coming soon...</p>
      <Link to="/admin" className="text-primary-600 hover:underline mt-4 inline-block">
        ← Back to list
      </Link>
    </div>
  )
}
