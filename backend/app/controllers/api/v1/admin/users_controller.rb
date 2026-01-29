module Api
  module V1
    module Admin
      class UsersController < BaseController
        before_action :authenticate_user!
        before_action :require_staff!, only: [:me]
        before_action :require_admin!, except: [:me]
        before_action :set_user, only: [:show, :update, :destroy]

        def index
          users = User.order(:created_at)
          render json: { users: users.map { |u| serialize_user(u) } }
        end

        def show
          render json: { user: serialize_user(@user) }
        end

        def me
          render json: { user: serialize_user(current_user) }
        end

        def create
          user = User.new(user_params)
          # Generate placeholder clerk_id for invited users
          user.clerk_id ||= "pending_#{SecureRandom.uuid}"

          if user.save
            render json: { user: serialize_user(user) }, status: :created
          else
            render json: { errors: user.errors.full_messages }, status: :unprocessable_entity
          end
        end

        def update
          if @user.update(user_params)
            render json: { user: serialize_user(@user) }
          else
            render json: { errors: @user.errors.full_messages }, status: :unprocessable_entity
          end
        end

        def destroy
          if @user == current_user
            render json: { error: "Cannot delete yourself" }, status: :unprocessable_entity
            return
          end

          @user.destroy
          head :no_content
        end

        private

        def set_user
          @user = User.find(params[:id])
        end

        def user_params
          params.permit(:email, :first_name, :last_name, :role)
        end

        def serialize_user(user)
          {
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name,
            role: user.role,
            is_admin: user.admin?,
            is_staff: user.staff?,
            created_at: user.created_at
          }
        end
      end
    end
  end
end
