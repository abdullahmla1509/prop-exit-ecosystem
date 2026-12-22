CREATE TABLE IF NOT EXISTS accounts (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  role ENUM('admin', 'staff') NOT NULL DEFAULT 'staff',
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX accounts_role_active (role, active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE consultation_cases
  ADD COLUMN assignee_account_id BIGINT UNSIGNED NULL AFTER assignee,
  ADD COLUMN legacy_assignee VARCHAR(254) NULL AFTER assignee_account_id,
  ADD INDEX consultation_assignee_account (assignee_account_id, status, created_at),
  ADD CONSTRAINT consultation_assignee_account_fk
    FOREIGN KEY (assignee_account_id) REFERENCES accounts(id)
    ON DELETE SET NULL;

UPDATE consultation_cases
SET legacy_assignee = assignee
WHERE assignee IS NOT NULL AND legacy_assignee IS NULL;

CREATE TABLE IF NOT EXISTS audit_events (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  actor_account_id BIGINT UNSIGNED NULL,
  actor_email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NULL,
  action VARCHAR(80) NOT NULL,
  target_type VARCHAR(40) NOT NULL,
  target_id VARCHAR(150) NOT NULL,
  details JSON NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX audit_created (created_at),
  INDEX audit_actor (actor_account_id, created_at),
  CONSTRAINT audit_actor_account_fk FOREIGN KEY (actor_account_id) REFERENCES accounts(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
