class CreateSubmissionNotes < ActiveRecord::Migration[8.1]
  def change
    create_table :submission_notes do |t|
      t.references :intake_submission, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.text :note

      t.timestamps
    end
  end
end
