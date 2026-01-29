class PatientMedicalHistory < ApplicationRecord
  belongs_to :patient

  # Medical conditions stored as JSON array
  serialize :medical_conditions, coder: JSON
end
