import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for auth token (will be used for admin routes)
let getAuthToken: (() => Promise<string | null>) | null = null

export function setAuthTokenGetter(getter: () => Promise<string | null>) {
  getAuthToken = getter
}

api.interceptors.request.use(async (config) => {
  if (getAuthToken) {
    const token = await getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// API functions
export const intakeApi = {
  // Submit a new intake form (public - no auth required)
  submitIntakeForm: (data: IntakeFormData) =>
    api.post<{ submission: IntakeSubmission }>('/intake_submissions', { intake_submission: data }),
}

export const adminApi = {
  // Get all submissions (admin only)
  getSubmissions: (params?: { page?: number; status?: string; search?: string }) =>
    api.get<{ submissions: IntakeSubmission[]; total: number; page: number }>('/admin/submissions', { params }),

  // Get a single submission
  getSubmission: (id: number) =>
    api.get<{ submission: IntakeSubmission }>(`/admin/submissions/${id}`),

  // Update submission status
  updateSubmissionStatus: (id: number, status: string) =>
    api.patch<{ submission: IntakeSubmission }>(`/admin/submissions/${id}`, { status }),

  // Add a note to a submission
  addNote: (submissionId: number, note: string) =>
    api.post<{ note: SubmissionNote }>(`/admin/submissions/${submissionId}/notes`, { note }),
}

// Types
export interface IntakeFormData {
  // Personal Information
  first_name: string
  last_name: string
  date_of_birth: string
  gender: string
  email: string
  phone: string
  preferred_contact: string

  // Address
  street_address: string
  address_line_2?: string
  city: string
  state: string
  zip_code: string

  // Insurance
  has_insurance: boolean
  insurance_provider?: string
  policy_number?: string
  group_number?: string
  policy_holder_name?: string
  relationship_to_patient?: string

  // Medical History
  current_medications?: string
  allergies?: string
  medical_conditions?: string[]
  previous_surgeries?: string
  primary_care_physician?: string

  // Reason for Visit
  reason_for_visit: string
  symptom_duration?: string
  pain_level?: number
  additional_notes?: string

  // Emergency Contact
  emergency_contact_name: string
  emergency_contact_relationship: string
  emergency_contact_phone: string

  // Consent
  consent_to_treatment: boolean
  privacy_agreement: boolean
  electronic_signature: string
}

export interface IntakeSubmission {
  id: number
  reference_number: string
  status: 'new' | 'reviewed' | 'archived'
  submitted_at: string
  patient: {
    id: number
    first_name: string
    last_name: string
    email: string
    phone: string
  }
  notes?: SubmissionNote[]
}

export interface SubmissionNote {
  id: number
  note: string
  created_at: string
  user: {
    first_name: string
    last_name: string
  }
}

export default api
