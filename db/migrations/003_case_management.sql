ALTER TABLE consultation_cases
  ADD COLUMN converted_client_id BIGINT UNSIGNED NULL AFTER assignee_account_id,
  ADD COLUMN converted_case_id BIGINT UNSIGNED NULL AFTER converted_client_id,
  ADD COLUMN converted_at TIMESTAMP NULL AFTER converted_case_id,
  ADD COLUMN conversion_status ENUM('open','converted') NOT NULL DEFAULT 'open',
  ADD UNIQUE INDEX consultation_converted_case_unique (converted_case_id),
  ADD UNIQUE INDEX consultation_request_unique (request_id);

CREATE TABLE clients (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NULL,
  phone VARCHAR(35) CHARACTER SET ascii COLLATE ascii_bin NULL,
  normalized_email VARCHAR(254) CHARACTER SET ascii COLLATE ascii_bin NULL,
  normalized_phone VARCHAR(35) CHARACTER SET ascii COLLATE ascii_bin NULL,
  source_record VARCHAR(150) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE INDEX client_normalized_email (normalized_email),
  UNIQUE INDEX client_normalized_phone (normalized_phone),
  INDEX client_name (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE cases (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference VARCHAR(23) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
  consultation_id BIGINT UNSIGNED NOT NULL UNIQUE,
  client_id BIGINT UNSIGNED NOT NULL,
  assignee_account_id BIGINT UNSIGNED NULL,
  service ENUM('sale-resale','purchase','grace-period','payment-plan','settlement','unsure') NOT NULL,
  status ENUM('open','in-progress','awaiting-client','awaiting-third-party','closed') NOT NULL DEFAULT 'open',
  priority ENUM('routine','urgent') NOT NULL DEFAULT 'routine',
  next_action VARCHAR(500) NOT NULL DEFAULT '',
  original_deadline DATE NULL,
  notice_deadline DATE NULL,
  version INT UNSIGNED NOT NULL DEFAULT 1,
  opened_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX case_assignee_status (assignee_account_id,status,updated_at),
  CONSTRAINT case_consultation_fk FOREIGN KEY (consultation_id) REFERENCES consultation_cases(id),
  CONSTRAINT case_client_fk FOREIGN KEY (client_id) REFERENCES clients(id),
  CONSTRAINT case_assignee_fk FOREIGN KEY (assignee_account_id) REFERENCES accounts(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE consultation_cases
  ADD CONSTRAINT consultation_converted_client_fk FOREIGN KEY (converted_client_id) REFERENCES clients(id),
  ADD CONSTRAINT consultation_converted_case_fk FOREIGN KEY (converted_case_id) REFERENCES cases(id);

CREATE TABLE case_notes (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  case_id BIGINT UNSIGNED NOT NULL,
  author_account_id BIGINT UNSIGNED NOT NULL,
  body TEXT NOT NULL,
  status ENUM('active','corrected','archived') NOT NULL DEFAULT 'active',
  corrected_from_id BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX note_case_history (case_id,status,created_at),
  CONSTRAINT note_case_fk FOREIGN KEY (case_id) REFERENCES cases(id),
  CONSTRAINT note_author_fk FOREIGN KEY (author_account_id) REFERENCES accounts(id),
  CONSTRAINT note_correction_fk FOREIGN KEY (corrected_from_id) REFERENCES case_notes(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE case_documents (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  case_id BIGINT UNSIGNED NOT NULL,
  uploader_account_id BIGINT UNSIGNED NOT NULL,
  category VARCHAR(60) NOT NULL,
  original_filename VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  storage_key CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
  mime_type VARCHAR(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  size_bytes BIGINT UNSIGNED NOT NULL,
  status ENUM('active','archived') NOT NULL DEFAULT 'active',
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  archived_at TIMESTAMP NULL,
  INDEX document_case_status (case_id,status,uploaded_at),
  CONSTRAINT document_case_fk FOREIGN KEY (case_id) REFERENCES cases(id),
  CONSTRAINT document_uploader_fk FOREIGN KEY (uploader_account_id) REFERENCES accounts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE case_followups (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  case_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(180) NOT NULL,
  due_at DATETIME NULL,
  due_date DATE NULL,
  priority ENUM('routine','high','urgent') NOT NULL DEFAULT 'routine',
  owner_account_id BIGINT UNSIGNED NOT NULL,
  status ENUM('open','completed','cancelled','rescheduled') NOT NULL DEFAULT 'open',
  note VARCHAR(1000) NULL,
  version INT UNSIGNED NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX followup_scope_status (case_id,status,due_at,due_date),
  INDEX followup_owner_status (owner_account_id,status,due_at,due_date),
  CONSTRAINT followup_case_fk FOREIGN KEY (case_id) REFERENCES cases(id),
  CONSTRAINT followup_owner_fk FOREIGN KEY (owner_account_id) REFERENCES accounts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE case_proposals (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  case_id BIGINT UNSIGNED NOT NULL,
  type ENUM('grace-period','revised-instalments','settlement') NOT NULL,
  title VARCHAR(180) NOT NULL,
  status ENUM('draft','awaiting-client-approval','approved-to-send','sent-externally','countered','conditionally-accepted','formally-effective','declined','withdrawn') NOT NULL DEFAULT 'draft',
  original_due_date DATE NULL,
  effective_date DATE NULL,
  current_version INT UNSIGNED NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX proposal_case_status (case_id,status,updated_at),
  CONSTRAINT proposal_case_fk FOREIGN KEY (case_id) REFERENCES cases(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE case_proposal_versions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  proposal_id BIGINT UNSIGNED NOT NULL,
  version INT UNSIGNED NOT NULL,
  amount DECIMAL(12,2) NULL,
  proposed_date DATE NULL,
  confirmed_date DATE NULL,
  assumptions TEXT NULL,
  conditions TEXT NULL,
  terms TEXT NULL,
  client_approved_at TIMESTAMP NULL,
  approved_by_account_id BIGINT UNSIGNED NULL,
  created_by_account_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE INDEX proposal_version_unique (proposal_id,version),
  CONSTRAINT proposal_version_proposal_fk FOREIGN KEY (proposal_id) REFERENCES case_proposals(id),
  CONSTRAINT proposal_version_creator_fk FOREIGN KEY (created_by_account_id) REFERENCES accounts(id),
  CONSTRAINT proposal_version_approver_fk FOREIGN KEY (approved_by_account_id) REFERENCES accounts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE case_proposal_milestones (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  proposal_id BIGINT UNSIGNED NOT NULL,
  proposal_version_id BIGINT UNSIGNED NULL,
  milestone ENUM('client-approved','external-sent','developer-response','countered','conditionally-accepted','evidence-verified','formally-effective','declined','withdrawn') NOT NULL,
  evidence_summary VARCHAR(1000) NULL,
  communication_summary VARCHAR(1000) NULL,
  actor_account_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX proposal_milestone_history (proposal_id,created_at),
  CONSTRAINT proposal_milestone_proposal_fk FOREIGN KEY (proposal_id) REFERENCES case_proposals(id),
  CONSTRAINT proposal_milestone_version_fk FOREIGN KEY (proposal_version_id) REFERENCES case_proposal_versions(id),
  CONSTRAINT proposal_milestone_actor_fk FOREIGN KEY (actor_account_id) REFERENCES accounts(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
