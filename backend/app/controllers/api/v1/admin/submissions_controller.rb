module Api
  module V1
    module Admin
      class SubmissionsController < BaseController
        before_action :authenticate_user!
        before_action :require_staff!
        before_action :set_submission, only: [:show, :update]

        def index
          submissions = IntakeSubmission.includes(:patient, :submission_notes)
                                        .by_status(params[:status])
                                        .search(params[:search])
                                        .recent_first

          # Pagination
          page = (params[:page] || 1).to_i
          per_page = (params[:per_page] || 25).to_i
          total = submissions.count
          submissions = submissions.offset((page - 1) * per_page).limit(per_page)

          render json: {
            submissions: submissions.map { |s| serialize_submission(s) },
            total: total,
            page: page,
            per_page: per_page,
            total_pages: (total.to_f / per_page).ceil
          }
        end

        def show
          render json: {
            submission: serialize_submission_detail(@submission)
          }
        end

        def update
          if @submission.update(submission_update_params)
            render json: { submission: serialize_submission(@submission) }
          else
            render json: { errors: @submission.errors.full_messages }, status: :unprocessable_entity
          end
        end

        private

        def set_submission
          @submission = IntakeSubmission.includes(:patient, :submission_notes).find(params[:id])
        end

        def submission_update_params
          params.permit(:status)
        end

        def serialize_submission(submission)
          {
            id: submission.id,
            reference_number: submission.patient.reference_number,
            status: submission.status,
            submitted_at: submission.submitted_at,
            patient: {
              id: submission.patient.id,
              first_name: submission.patient.first_name,
              last_name: submission.patient.last_name,
              email: submission.patient.email,
              phone: submission.patient.phone
            },
            notes_count: submission.submission_notes.size
          }
        end

        def serialize_submission_detail(submission)
          patient = submission.patient

          {
            id: submission.id,
            reference_number: patient.reference_number,
            status: submission.status,
            submitted_at: submission.submitted_at,

            patient: {
              id: patient.id,
              first_name: patient.first_name,
              last_name: patient.last_name,
              date_of_birth: patient.date_of_birth,
              gender: patient.gender,
              email: patient.email,
              phone: patient.phone,
              preferred_contact: patient.preferred_contact
            },

            address: patient.patient_address&.attributes&.except("id", "patient_id", "created_at", "updated_at"),
            insurance: patient.patient_insurance&.attributes&.except("id", "patient_id", "created_at", "updated_at"),
            medical_history: patient.patient_medical_history&.attributes&.except("id", "patient_id", "created_at", "updated_at"),

            visit_info: {
              reason_for_visit: submission.reason_for_visit,
              symptom_duration: submission.symptom_duration,
              pain_level: submission.pain_level,
              additional_notes: submission.additional_notes
            },

            emergency_contact: {
              name: submission.emergency_contact_name,
              relationship: submission.emergency_contact_relationship,
              phone: submission.emergency_contact_phone
            },

            consent: {
              consent_to_treatment: submission.consent_to_treatment,
              privacy_agreement: submission.privacy_agreement,
              electronic_signature: submission.electronic_signature,
              signature_date: submission.signature_date
            },

            notes: submission.submission_notes.includes(:user).order(created_at: :desc).map do |note|
              {
                id: note.id,
                note: note.note,
                created_at: note.created_at,
                user: {
                  first_name: note.user&.first_name,
                  last_name: note.user&.last_name
                }
              }
            end
          }
        end
      end
    end
  end
end
