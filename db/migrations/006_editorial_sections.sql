-- Preserve pilot IDs and all revisions. Derive immutable type from the ID namespace.
ALTER TABLE editorial_items
 ADD COLUMN IF NOT EXISTS kind VARCHAR(8) AS (IF(id='grace' OR LEFT(id,6)='guide-', 'guides','articles')) PERSISTENT,
 ADD COLUMN IF NOT EXISTS creation_key CHAR(36) NULL,
 ADD UNIQUE INDEX IF NOT EXISTS unique_creation (creation_key),
 ADD INDEX IF NOT EXISTS editorial_section (kind,id);

ALTER TABLE editorial_revisions
 ADD INDEX IF NOT EXISTS editorial_effective (item,cancelled,starts,version);