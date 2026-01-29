class CreatePatients < ActiveRecord::Migration[8.1]
  def change
    create_table :patients do |t|
      t.string :reference_number
      t.string :first_name
      t.string :last_name
      t.date :date_of_birth
      t.string :gender
      t.string :email
      t.string :phone
      t.string :preferred_contact

      t.timestamps
    end
    add_index :patients, :reference_number, unique: true
  end
end
