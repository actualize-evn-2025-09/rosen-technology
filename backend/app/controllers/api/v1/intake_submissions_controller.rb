module Api
  module V1
    class IntakeSubmissionsController < BaseController
      # Public endpoint - no auth required
      skip_before_action :authenticate_user!, only: [:create], raise: false

      def create
        ActiveRecord::Base.transaction do
          # Create patient
          patient = Patient.new(patient_params)
          patient.build_patient_address(address_params)
          patient.build_patient_insurance(insurance_params)
          patient.build_patient_medical_history(medical_history_params)

          unless patient.save
            render json: { errors: patient.errors.full_messages }, status: :unprocessable_entity
            raise ActiveRecord::Rollback
          end

          # Create intake submission
          submission = patient.intake_submissions.build(submission_params)

          unless submission.save
            render json: { errors: submission.errors.full_messages }, status: :unprocessable_entity
            raise ActiveRecord::Rollback
          end

          render json: {
            submission: {
              id: submission.id,
              reference_number: patient.reference_number,
              status: submission.status,
              submitted_at: submission.submitted_at,
              patient: {
                id: patient.id,
                first_name: patient.first_name,
                last_name: patient.last_name,
                email: patient.email
              }
            },
            message: "Your intake form has been submitted successfully."
          }, status: :created
        end
      end

      private

      def patient_params
        params.require(:intake_submission).permit(
          :first_name, :last_name, :date_of_birth, :gender,
          :email, :phone, :preferred_contact
        )
      end

      def address_params
        params.require(:intake_submission).permit(
          :street_address, :address_line_2, :city, :state, :zip_code
        )
      end

      def insurance_params
        params.require(:intake_submission).permit(
          :has_insurance, :insurance_provider, :policy_number,
          :group_number, :policy_holder_name, :relationship_to_patient
        ).tap do |p|
          # Map insurance_provider to provider
          p[:provider] = p.delete(:insurance_provider) if p[:insurance_provider]
        end
      end

      def medical_history_params
        params.require(:intake_submission).permit(
          :current_medications, :allergies, :previous_surgeries,
          :primary_care_physician, medical_conditions: []
        )
      end

      def submission_params
        params.require(:intake_submission).permit(
          :reason_for_visit, :symptom_duration, :pain_level, :additional_notes,
          :emergency_contact_name, :emergency_contact_relationship, :emergency_contact_phone,
          :consent_to_treatment, :privacy_agreement, :electronic_signature
        )
      end
    end
  end
end
