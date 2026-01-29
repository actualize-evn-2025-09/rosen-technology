class Patient < ApplicationRecord
  validates :reference_number, presence: true, uniqueness: true
  validates :first_name, presence: true
  validates :last_name, presence: true
  validates :date_of_birth, presence: true
  validates :gender, presence: true
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, presence: true
  validates :preferred_contact, presence: true, inclusion: { in: %w[phone email text] }

  has_one :patient_address, dependent: :destroy
  has_one :patient_insurance, dependent: :destroy
  has_one :patient_medical_history, dependent: :destroy
  has_many :intake_submissions, dependent: :destroy

  accepts_nested_attributes_for :patient_address
  accepts_nested_attributes_for :patient_insurance
  accepts_nested_attributes_for :patient_medical_history

  before_validation :generate_reference_number, on: :create

  def full_name
    "#{first_name} #{last_name}"
  end

  private

  def generate_reference_number
    return if reference_number.present?

    date_prefix = Date.current.strftime("%Y%m%d")
    sequence = self.class.where("reference_number LIKE ?", "RT-#{date_prefix}-%").count + 1
    self.reference_number = "RT-#{date_prefix}-#{sequence.to_s.rjust(3, '0')}"
  end
end
