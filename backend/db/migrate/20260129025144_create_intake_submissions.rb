class CreateIntakeSubmissions < ActiveRecord::Migration[8.1]
  def change
    create_table :intake_submissions do |t|
      t.references :patient, null: false, foreign_key: true
      t.text :reason_for_visit
      t.string :symptom_duration
      t.integer :pain_level
      t.text :additional_notes
      t.string :emergency_contact_name
      t.string :emergency_contact_relationship
      t.string :emergency_contact_phone
      t.boolean :consent_to_treatment
      t.boolean :privacy_agreement
      t.string :electronic_signature
      t.datetime :signature_date
      t.string :status
      t.datetime :submitted_at

      t.timestamps
    end
  end
end
