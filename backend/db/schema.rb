# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_01_29_025149) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "intake_submissions", force: :cascade do |t|
    t.text "additional_notes"
    t.boolean "consent_to_treatment"
    t.datetime "created_at", null: false
    t.string "electronic_signature"
    t.string "emergency_contact_name"
    t.string "emergency_contact_phone"
    t.string "emergency_contact_relationship"
    t.integer "pain_level"
    t.bigint "patient_id", null: false
    t.boolean "privacy_agreement"
    t.text "reason_for_visit"
    t.datetime "signature_date"
    t.string "status"
    t.datetime "submitted_at"
    t.string "symptom_duration"
    t.datetime "updated_at", null: false
    t.index ["patient_id"], name: "index_intake_submissions_on_patient_id"
  end

  create_table "patient_addresses", force: :cascade do |t|
    t.string "address_line_2"
    t.string "city"
    t.datetime "created_at", null: false
    t.bigint "patient_id", null: false
    t.string "state"
    t.string "street_address"
    t.datetime "updated_at", null: false
    t.string "zip_code"
    t.index ["patient_id"], name: "index_patient_addresses_on_patient_id"
  end

  create_table "patient_insurances", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "group_number"
    t.boolean "has_insurance"
    t.bigint "patient_id", null: false
    t.string "policy_holder_name"
    t.string "policy_number"
    t.string "provider"
    t.string "relationship_to_patient"
    t.datetime "updated_at", null: false
    t.index ["patient_id"], name: "index_patient_insurances_on_patient_id"
  end

  create_table "patient_medical_histories", force: :cascade do |t|
    t.text "allergies"
    t.datetime "created_at", null: false
    t.text "current_medications"
    t.text "medical_conditions"
    t.bigint "patient_id", null: false
    t.text "previous_surgeries"
    t.string "primary_care_physician"
    t.datetime "updated_at", null: false
    t.index ["patient_id"], name: "index_patient_medical_histories_on_patient_id"
  end

  create_table "patients", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.date "date_of_birth"
    t.string "email"
    t.string "first_name"
    t.string "gender"
    t.string "last_name"
    t.string "phone"
    t.string "preferred_contact"
    t.string "reference_number"
    t.datetime "updated_at", null: false
    t.index ["reference_number"], name: "index_patients_on_reference_number", unique: true
  end

  create_table "submission_notes", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "intake_submission_id", null: false
    t.text "note"
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["intake_submission_id"], name: "index_submission_notes_on_intake_submission_id"
    t.index ["user_id"], name: "index_submission_notes_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "clerk_id"
    t.datetime "created_at", null: false
    t.string "email"
    t.string "first_name"
    t.string "last_name"
    t.string "role"
    t.datetime "updated_at", null: false
    t.index ["clerk_id"], name: "index_users_on_clerk_id", unique: true
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "intake_submissions", "patients"
  add_foreign_key "patient_addresses", "patients"
  add_foreign_key "patient_insurances", "patients"
  add_foreign_key "patient_medical_histories", "patients"
  add_foreign_key "submission_notes", "intake_submissions"
  add_foreign_key "submission_notes", "users"
end
