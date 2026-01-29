class User < ApplicationRecord
  ROLES = %w[admin staff].freeze

  validates :clerk_id, presence: true, uniqueness: true
  validates :email, presence: true, uniqueness: { case_sensitive: false }
  validates :role, inclusion: { in: ROLES }

  has_many :submission_notes, dependent: :nullify

  before_validation :set_default_role, on: :create

  def admin?
    role == "admin"
  end

  def staff?
    role == "staff" || admin?
  end

  def full_name
    [first_name, last_name].compact.join(" ").presence || email.split("@").first
  end

  private

  def set_default_role
    self.role ||= "staff"
  end
end
