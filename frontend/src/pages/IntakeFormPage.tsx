import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { intakeApi } from '../lib/api'
import type { IntakeFormData } from '../lib/api'

// Form step definitions
const STEPS = [
  { id: 1, title: 'Personal Information', description: 'Basic contact information' },
  { id: 2, title: 'Address', description: 'Your home address' },
  { id: 3, title: 'Insurance', description: 'Insurance information' },
  { id: 4, title: 'Medical History', description: 'Your medical background' },
  { id: 5, title: 'Reason for Visit', description: 'Why are you visiting?' },
  { id: 6, title: 'Emergency Contact', description: 'In case of emergency' },
  { id: 7, title: 'Consent', description: 'Review and sign' },
]

// Initial form data
const initialFormData = {
  // Personal
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  gender: '',
  email: '',
  phone: '',
  preferredContact: '',
  // Address
  streetAddress: '',
  addressLine2: '',
  city: '',
  state: '',
  zipCode: '',
  // Insurance
  hasInsurance: false,
  insuranceProvider: '',
  policyNumber: '',
  groupNumber: '',
  policyHolderName: '',
  relationshipToPatient: '',
  // Medical History
  currentMedications: '',
  allergies: '',
  medicalConditions: [] as string[],
  previousSurgeries: '',
  primaryCarePhysician: '',
  // Reason for Visit
  reasonForVisit: '',
  symptomDuration: '',
  painLevel: 5,
  additionalNotes: '',
  // Emergency Contact
  emergencyContactName: '',
  emergencyContactRelationship: '',
  emergencyContactPhone: '',
  // Consent
  consentToTreatment: false,
  privacyAgreement: false,
  electronicSignature: '',
}

type FormData = typeof initialFormData

export default function IntakeFormPage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>(() => {
    // Load from localStorage if available
    const saved = localStorage.getItem('intakeFormDraft')
    return saved ? JSON.parse(saved) : initialFormData
  })

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('intakeFormDraft', JSON.stringify(formData))
  }, [formData])

  const updateField = (field: keyof FormData, value: string | boolean | number | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(prev => prev + 1)
      window.scrollTo(0, 0)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.consentToTreatment || !formData.privacyAgreement || !formData.electronicSignature) {
      setSubmitError('Please complete all required consent fields.')
      return
    }

    setIsSubmitting(true)
    setSubmitError(null)

    try {
      // Transform form data to API format (camelCase to snake_case)
      const apiData: IntakeFormData = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        date_of_birth: formData.dateOfBirth,
        gender: formData.gender,
        email: formData.email,
        phone: formData.phone,
        preferred_contact: formData.preferredContact,
        street_address: formData.streetAddress,
        address_line_2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zipCode,
        has_insurance: formData.hasInsurance,
        insurance_provider: formData.insuranceProvider,
        policy_number: formData.policyNumber,
        group_number: formData.groupNumber,
        policy_holder_name: formData.policyHolderName,
        relationship_to_patient: formData.relationshipToPatient,
        current_medications: formData.currentMedications,
        allergies: formData.allergies,
        medical_conditions: formData.medicalConditions,
        previous_surgeries: formData.previousSurgeries,
        primary_care_physician: formData.primaryCarePhysician,
        reason_for_visit: formData.reasonForVisit,
        symptom_duration: formData.symptomDuration,
        pain_level: formData.painLevel,
        additional_notes: formData.additionalNotes,
        emergency_contact_name: formData.emergencyContactName,
        emergency_contact_relationship: formData.emergencyContactRelationship,
        emergency_contact_phone: formData.emergencyContactPhone,
        consent_to_treatment: formData.consentToTreatment,
        privacy_agreement: formData.privacyAgreement,
        electronic_signature: formData.electronicSignature,
      }

      const response = await intakeApi.submitIntakeForm(apiData)
      
      // Clear the draft from localStorage
      localStorage.removeItem('intakeFormDraft')
      
      // Navigate to confirmation page with the reference number
      navigate('/confirmation', { 
        state: { 
          referenceNumber: response.data.submission.reference_number,
          patientName: `${formData.firstName} ${formData.lastName}`,
          email: formData.email
        }
      })
    } catch (error: unknown) {
      console.error('Submission error:', error)
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { errors?: string[] } } }
        setSubmitError(axiosError.response?.data?.errors?.join(', ') || 'Failed to submit form. Please try again.')
      } else {
        setSubmitError('Failed to submit form. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const progressPercent = (currentStep / STEPS.length) * 100

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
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
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
            <span>Step {currentStep} of {STEPS.length}</span>
            <span>{STEPS[currentStep - 1].title}</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{STEPS[currentStep - 1].title}</h1>
          <p className="text-slate-600 mb-8">{STEPS[currentStep - 1].description}</p>

          {/* Dynamic Step Content */}
          {currentStep === 1 && (
            <StepPersonalInfo formData={formData} updateField={updateField} />
          )}
          {currentStep === 2 && (
            <StepAddress formData={formData} updateField={updateField} />
          )}
          {currentStep === 3 && (
            <StepInsurance formData={formData} updateField={updateField} />
          )}
          {currentStep === 4 && (
            <StepMedicalHistory formData={formData} updateField={updateField} />
          )}
          {currentStep === 5 && (
            <StepReasonForVisit formData={formData} updateField={updateField} />
          )}
          {currentStep === 6 && (
            <StepEmergencyContact formData={formData} updateField={updateField} />
          )}
          {currentStep === 7 && (
            <StepConsent formData={formData} updateField={updateField} />
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-200">
            {currentStep === 1 ? (
              <Link
                to="/"
                className="px-6 py-3 text-slate-600 font-medium hover:text-slate-900 transition-colors"
              >
                Cancel
              </Link>
            ) : (
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 text-slate-600 font-medium hover:text-slate-900 transition-colors flex items-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>
            )}
            
            {currentStep < STEPS.length ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-xl shadow-lg shadow-primary-600/25 hover:bg-primary-700 transition-all flex items-center"
              >
                Next Step
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-8 py-3 bg-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Form
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Error Message */}
          {submitError && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {submitError}
            </div>
          )}
        </div>

        {/* Help Text */}
        <p className="text-center text-slate-500 text-sm mt-6">
          Need help? Contact us at{' '}
          <a href="mailto:support@rosen-technology.com" className="text-primary-600 hover:underline">
            support@rosen-technology.com
          </a>
        </p>
      </main>
    </div>
  )
}

// Reusable input component
function FormInput({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false 
}: { 
  label: string
  name: string
  type?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
        placeholder={placeholder}
      />
    </div>
  )
}

// Step Components
interface StepProps {
  formData: FormData
  updateField: (field: keyof FormData, value: string | boolean | number | string[]) => void
}

function StepPersonalInfo({ formData, updateField }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormInput
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={(v) => updateField('firstName', v)}
          placeholder="Enter your first name"
          required
        />
        <FormInput
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={(v) => updateField('lastName', v)}
          placeholder="Enter your last name"
          required
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormInput
          label="Date of Birth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={(v) => updateField('dateOfBirth', v)}
          required
        />
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-2">
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            id="gender"
            value={formData.gender}
            onChange={(e) => updateField('gender', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>
      </div>

      <FormInput
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={(v) => updateField('email', v)}
        placeholder="you@example.com"
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <FormInput
          label="Phone Number"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={(v) => updateField('phone', v)}
          placeholder="(555) 123-4567"
          required
        />
        <div>
          <label htmlFor="preferredContact" className="block text-sm font-medium text-slate-700 mb-2">
            Preferred Contact <span className="text-red-500">*</span>
          </label>
          <select
            id="preferredContact"
            value={formData.preferredContact}
            onChange={(e) => updateField('preferredContact', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
          >
            <option value="">Select preference</option>
            <option value="phone">Phone Call</option>
            <option value="email">Email</option>
            <option value="text">Text Message</option>
          </select>
        </div>
      </div>
    </div>
  )
}

function StepAddress({ formData, updateField }: StepProps) {
  const states = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
    'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
    'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
    'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
    'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ]

  return (
    <div className="space-y-6">
      <FormInput
        label="Street Address"
        name="streetAddress"
        value={formData.streetAddress}
        onChange={(v) => updateField('streetAddress', v)}
        placeholder="123 Main Street"
        required
      />
      
      <FormInput
        label="Address Line 2"
        name="addressLine2"
        value={formData.addressLine2}
        onChange={(v) => updateField('addressLine2', v)}
        placeholder="Apt, Suite, Unit (optional)"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        <div className="col-span-2 sm:col-span-1">
          <FormInput
            label="City"
            name="city"
            value={formData.city}
            onChange={(v) => updateField('city', v)}
            placeholder="City"
            required
          />
        </div>
        <div>
          <label htmlFor="state" className="block text-sm font-medium text-slate-700 mb-2">
            State <span className="text-red-500">*</span>
          </label>
          <select
            id="state"
            value={formData.state}
            onChange={(e) => updateField('state', e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
          >
            <option value="">State</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <FormInput
            label="ZIP Code"
            name="zipCode"
            value={formData.zipCode}
            onChange={(v) => updateField('zipCode', v)}
            placeholder="12345"
            required
          />
        </div>
      </div>
    </div>
  )
}

function StepInsurance({ formData, updateField }: StepProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-4">
          Do you have insurance? <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => updateField('hasInsurance', true)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
              formData.hasInsurance 
                ? 'border-primary-500 bg-primary-50 text-primary-700' 
                : 'border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => updateField('hasInsurance', false)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
              !formData.hasInsurance 
                ? 'border-primary-500 bg-primary-50 text-primary-700' 
                : 'border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            No
          </button>
        </div>
      </div>

      {formData.hasInsurance && (
        <>
          <FormInput
            label="Insurance Provider"
            name="insuranceProvider"
            value={formData.insuranceProvider}
            onChange={(v) => updateField('insuranceProvider', v)}
            placeholder="e.g., Blue Cross Blue Shield"
            required
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FormInput
              label="Policy Number"
              name="policyNumber"
              value={formData.policyNumber}
              onChange={(v) => updateField('policyNumber', v)}
              placeholder="Policy number"
              required
            />
            <FormInput
              label="Group Number"
              name="groupNumber"
              value={formData.groupNumber}
              onChange={(v) => updateField('groupNumber', v)}
              placeholder="Group number (optional)"
            />
          </div>

          <FormInput
            label="Policy Holder Name (if different from patient)"
            name="policyHolderName"
            value={formData.policyHolderName}
            onChange={(v) => updateField('policyHolderName', v)}
            placeholder="Leave blank if you are the policy holder"
          />

          {formData.policyHolderName && (
            <div>
              <label htmlFor="relationshipToPatient" className="block text-sm font-medium text-slate-700 mb-2">
                Relationship to Patient
              </label>
              <select
                id="relationshipToPatient"
                value={formData.relationshipToPatient}
                onChange={(e) => updateField('relationshipToPatient', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
              >
                <option value="">Select relationship</option>
                <option value="self">Self</option>
                <option value="spouse">Spouse</option>
                <option value="parent">Parent</option>
                <option value="other">Other</option>
              </select>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function StepMedicalHistory({ formData, updateField }: StepProps) {
  const conditions = [
    'Diabetes', 'High Blood Pressure', 'Heart Disease', 'Asthma',
    'Arthritis', 'Cancer', 'Depression', 'Anxiety', 'Thyroid Disorder', 'None'
  ]

  const toggleCondition = (condition: string) => {
    const current = formData.medicalConditions
    if (current.includes(condition)) {
      updateField('medicalConditions', current.filter(c => c !== condition))
    } else {
      updateField('medicalConditions', [...current, condition])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="currentMedications" className="block text-sm font-medium text-slate-700 mb-2">
          Current Medications
        </label>
        <textarea
          id="currentMedications"
          value={formData.currentMedications}
          onChange={(e) => updateField('currentMedications', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
          placeholder="List any medications you're currently taking..."
        />
      </div>

      <div>
        <label htmlFor="allergies" className="block text-sm font-medium text-slate-700 mb-2">
          Allergies
        </label>
        <textarea
          id="allergies"
          value={formData.allergies}
          onChange={(e) => updateField('allergies', e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
          placeholder="List any allergies (medications, foods, etc.)..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-3">
          Medical Conditions (select all that apply)
        </label>
        <div className="grid grid-cols-2 gap-3">
          {conditions.map(condition => (
            <button
              key={condition}
              type="button"
              onClick={() => toggleCondition(condition)}
              className={`py-2 px-4 rounded-lg border text-sm font-medium transition-all text-left ${
                formData.medicalConditions.includes(condition)
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {condition}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="previousSurgeries" className="block text-sm font-medium text-slate-700 mb-2">
          Previous Surgeries
        </label>
        <textarea
          id="previousSurgeries"
          value={formData.previousSurgeries}
          onChange={(e) => updateField('previousSurgeries', e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
          placeholder="List any previous surgeries and approximate dates..."
        />
      </div>

      <FormInput
        label="Primary Care Physician"
        name="primaryCarePhysician"
        value={formData.primaryCarePhysician}
        onChange={(v) => updateField('primaryCarePhysician', v)}
        placeholder="Dr. Smith"
      />
    </div>
  )
}

function StepReasonForVisit({ formData, updateField }: StepProps) {
  const durations = [
    'Less than a week',
    '1-2 weeks',
    '2-4 weeks',
    '1-3 months',
    'More than 3 months'
  ]

  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="reasonForVisit" className="block text-sm font-medium text-slate-700 mb-2">
          Reason for Visit <span className="text-red-500">*</span>
        </label>
        <textarea
          id="reasonForVisit"
          value={formData.reasonForVisit}
          onChange={(e) => updateField('reasonForVisit', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
          placeholder="Please describe the main reason for your visit today..."
        />
      </div>

      <div>
        <label htmlFor="symptomDuration" className="block text-sm font-medium text-slate-700 mb-2">
          How long have you been experiencing these symptoms?
        </label>
        <select
          id="symptomDuration"
          value={formData.symptomDuration}
          onChange={(e) => updateField('symptomDuration', e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
        >
          <option value="">Select duration</option>
          {durations.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Pain Level (if applicable): {formData.painLevel}/10
        </label>
        <input
          type="range"
          min="0"
          max="10"
          value={formData.painLevel}
          onChange={(e) => updateField('painLevel', parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>No pain</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
      </div>

      <div>
        <label htmlFor="additionalNotes" className="block text-sm font-medium text-slate-700 mb-2">
          Additional Notes
        </label>
        <textarea
          id="additionalNotes"
          value={formData.additionalNotes}
          onChange={(e) => updateField('additionalNotes', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-none"
          placeholder="Any additional information you'd like us to know..."
        />
      </div>
    </div>
  )
}

function StepEmergencyContact({ formData, updateField }: StepProps) {
  const relationships = ['Spouse', 'Parent', 'Child', 'Sibling', 'Friend', 'Other']

  return (
    <div className="space-y-6">
      <div className="bg-gold-50 border border-gold-200 rounded-xl p-4 mb-6">
        <p className="text-gold-800 text-sm">
          Please provide someone we can contact in case of an emergency.
        </p>
      </div>

      <FormInput
        label="Emergency Contact Name"
        name="emergencyContactName"
        value={formData.emergencyContactName}
        onChange={(v) => updateField('emergencyContactName', v)}
        placeholder="Full name"
        required
      />

      <div>
        <label htmlFor="emergencyContactRelationship" className="block text-sm font-medium text-slate-700 mb-2">
          Relationship <span className="text-red-500">*</span>
        </label>
        <select
          id="emergencyContactRelationship"
          value={formData.emergencyContactRelationship}
          onChange={(e) => updateField('emergencyContactRelationship', e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none"
        >
          <option value="">Select relationship</option>
          {relationships.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <FormInput
        label="Emergency Contact Phone"
        name="emergencyContactPhone"
        type="tel"
        value={formData.emergencyContactPhone}
        onChange={(v) => updateField('emergencyContactPhone', v)}
        placeholder="(555) 123-4567"
        required
      />
    </div>
  )
}

function StepConsent({ formData, updateField }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 max-h-48 overflow-y-auto text-sm text-slate-600">
        <h4 className="font-semibold text-slate-900 mb-2">Consent to Treatment</h4>
        <p className="mb-4">
          I hereby consent to treatment by Rosen Technology and its healthcare providers. 
          I understand that this includes examination, diagnosis, and treatment as deemed 
          necessary by my healthcare provider.
        </p>
        <h4 className="font-semibold text-slate-900 mb-2">Privacy Notice</h4>
        <p>
          I acknowledge that I have received information about how my health information 
          will be used and protected in accordance with applicable privacy laws and regulations.
        </p>
      </div>

      <div className="space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.consentToTreatment}
            onChange={(e) => updateField('consentToTreatment', e.target.checked)}
            className="w-5 h-5 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-slate-700">
            I consent to treatment and understand the risks and benefits. <span className="text-red-500">*</span>
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.privacyAgreement}
            onChange={(e) => updateField('privacyAgreement', e.target.checked)}
            className="w-5 h-5 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-slate-700">
            I have read and agree to the Privacy Policy. <span className="text-red-500">*</span>
          </span>
        </label>
      </div>

      <div className="pt-4">
        <FormInput
          label="Electronic Signature (type your full legal name)"
          name="electronicSignature"
          value={formData.electronicSignature}
          onChange={(v) => updateField('electronicSignature', v)}
          placeholder="John Doe"
          required
        />
        <p className="text-xs text-slate-500 mt-2">
          By typing your name above, you agree this constitutes your electronic signature.
        </p>
      </div>

      <div className="bg-primary-50 border border-primary-200 rounded-xl p-4">
        <p className="text-primary-800 text-sm">
          <strong>Date:</strong> {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>
    </div>
  )
}
