Rails.application.routes.draw do
  # Health check for load balancers
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      # Public endpoint - no auth required
      resources :intake_submissions, only: [:create]

      # Admin endpoints - auth required
      namespace :admin do
        resources :submissions, only: [:index, :show, :update] do
          resources :notes, only: [:create], controller: "submission_notes"
        end
        resources :users, only: [:index, :show, :create, :update, :destroy]
        get "me", to: "users#me"
      end
    end
  end
end
