-- Seed data for Zealthy EMR
-- Password for both users: Password123!
-- Hashed with bcrypt (rounds=10): $2a$10$N/6GUruuWPll0AORMUzak.jfqg.YXwoITFJ3YqPmpof6rl.1pxBpC

-- Insert Mark Johnson
INSERT INTO patients (name, email, password, created_at, updated_at)
VALUES ('Mark Johnson', 'mark@some-email-provider.net', '$2a$10$N/6GUruuWPll0AORMUzak.jfqg.YXwoITFJ3YqPmpof6rl.1pxBpC', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Lisa Smith
INSERT INTO patients (name, email, password, created_at, updated_at)
VALUES ('Lisa Smith', 'lisa@some-email-provider.net', '$2a$10$N/6GUruuWPll0AORMUzak.jfqg.YXwoITFJ3YqPmpof6rl.1pxBpC', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert appointments and prescriptions
DO $$
DECLARE
  mark_id INT;
  lisa_id INT;
BEGIN
  -- Get patient IDs
  SELECT id INTO mark_id FROM patients WHERE email = 'mark@some-email-provider.net';
  SELECT id INTO lisa_id FROM patients WHERE email = 'lisa@some-email-provider.net';

  -- Insert Mark's appointments
  INSERT INTO appointments (patient_id, provider, datetime, repeat, created_at, updated_at) VALUES
  (mark_id, 'Dr Kim West', '2025-09-16 16:30:00-07', 'weekly', NOW(), NOW()),
  (mark_id, 'Dr Lin James', '2025-09-19 18:30:00-07', 'monthly', NOW(), NOW());

  -- Insert Mark's prescriptions
  INSERT INTO prescriptions (patient_id, medication, dosage, quantity, refill_on, refill_schedule, created_at, updated_at) VALUES
  (mark_id, 'Lexapro', '5mg', 2, '2025-10-05', 'monthly', NOW(), NOW()),
  (mark_id, 'Ozempic', '1mg', 1, '2025-10-10', 'monthly', NOW(), NOW());

  -- Insert Lisa's appointments
  INSERT INTO appointments (patient_id, provider, datetime, repeat, created_at, updated_at) VALUES
  (lisa_id, 'Dr Sally Field', '2025-09-22 18:15:00-07', 'monthly', NOW(), NOW()),
  (lisa_id, 'Dr Lin James', '2025-09-25 20:00:00-07', 'weekly', NOW(), NOW());

  -- Insert Lisa's prescriptions
  INSERT INTO prescriptions (patient_id, medication, dosage, quantity, refill_on, refill_schedule, created_at, updated_at) VALUES
  (lisa_id, 'Metformin', '500mg', 2, '2025-10-15', 'monthly', NOW(), NOW()),
  (lisa_id, 'Diovan', '100mg', 1, '2025-10-25', 'monthly', NOW(), NOW());
END $$;
