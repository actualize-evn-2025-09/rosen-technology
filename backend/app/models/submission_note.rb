class SubmissionNote < ApplicationRecord
  belongs_to :intake_submission
  belongs_to :user

  validates :note, presence: true
end
