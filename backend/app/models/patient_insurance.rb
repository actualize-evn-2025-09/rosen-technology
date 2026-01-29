class PatientInsurance < ApplicationRecord
  belongs_to :patient

  validates :provider, presence: true, if: :has_insurance?
  validates :policy_number, presence: true, if: :has_insurance?
end
