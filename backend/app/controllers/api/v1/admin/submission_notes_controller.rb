module Api
  module V1
    module Admin
      class SubmissionNotesController < BaseController
        before_action :authenticate_user!
        before_action :require_staff!

        def create
          submission = IntakeSubmission.find(params[:submission_id])
          note = submission.submission_notes.build(
            note: params[:note],
            user: current_user
          )

          if note.save
            render json: {
              note: {
                id: note.id,
                note: note.note,
                created_at: note.created_at,
                user: {
                  first_name: current_user.first_name,
                  last_name: current_user.last_name
                }
              }
            }, status: :created
          else
            render json: { errors: note.errors.full_messages }, status: :unprocessable_entity
          end
        end
      end
    end
  end
end
