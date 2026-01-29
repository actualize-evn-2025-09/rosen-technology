class CreatePatientInsurances < ActiveRecord::Migration[8.1]
  def change
    create_table :patient_insurances do |t|
      t.references :patient, null: false, foreign_key: true
      t.boolean :has_insurance
      t.string :provider
      t.string :policy_number
      t.string :group_number
      t.string :policy_holder_name
      t.string :relationship_to_patient

      t.timestamps
    end
  end
end
