class IntakeSubmission < ApplicationRecord
  STATUSES = %w[new reviewed archived].freeze

  belongs_to :patient
  has_many :submission_notes, dependent: :destroy

  validates :reason_for_visit, presence: true
  validates :emergency_contact_name, presence: true
  validates :emergency_contact_relationship, presence: true
  validates :emergency_contact_phone, presence: true
  validates :consent_to_treatment, acceptance: { accept: true }
  validates :privacy_agreement, acceptance: { accept: true }
  validates :electronic_signature, presence: true
  validates :status, inclusion: { in: STATUSES }

  before_validation :set_defaults, on: :create

  scope :by_status, ->(status) { where(status: status) if status.present? }
  scope :search, ->(term) {
    return all if term.blank?

    joins(:patient).where(
      "patients.first_name ILIKE :term OR patients.last_name ILIKE :term OR patients.email ILIKE :term OR patients.phone ILIKE :term OR patients.reference_number ILIKE :term",
      term: "%#{term}%"
    )
  }
  scope :recent_first, -> { order(submitted_at: :desc) }

  private

  def set_defaults
    self.status ||= "new"
    self.submitted_at ||= Time.current
    self.signature_date ||= Time.current
  end
end
