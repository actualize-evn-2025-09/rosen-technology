class CreatePatientAddresses < ActiveRecord::Migration[8.1]
  def change
    create_table :patient_addresses do |t|
      t.references :patient, null: false, foreign_key: true
      t.string :street_address
      t.string :address_line_2
      t.string :city
      t.string :state
      t.string :zip_code

      t.timestamps
    end
  end
end
