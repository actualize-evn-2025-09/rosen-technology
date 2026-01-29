class PatientAddress < ApplicationRecord
  belongs_to :patient

  validates :street_address, presence: true
  validates :city, presence: true
  validates :state, presence: true
  validates :zip_code, presence: true
end
