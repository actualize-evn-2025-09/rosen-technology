class CreatePatientMedicalHistories < ActiveRecord::Migration[8.1]
  def change
    create_table :patient_medical_histories do |t|
      t.references :patient, null: false, foreign_key: true
      t.text :current_medications
      t.text :allergies
      t.text :medical_conditions
      t.text :previous_surgeries
      t.string :primary_care_physician

      t.timestamps
    end
  end
end
