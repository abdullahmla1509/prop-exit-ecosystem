#!/bin/sh
set -eu
case "$DB_PASSWORD" in *[!a-f0-9]*|'') echo "Set a generated hexadecimal DB_PASSWORD" >&2; exit 1;; esac
test "${#DB_PASSWORD}" -ge 32
export MYSQL_PWD="$DB_ROOT_PASSWORD"
DB_HOST="${DB_HOST:-db}"
DB_PORT="${DB_PORT:-3306}"
MIGRATION_DIR="${MIGRATION_DIR:-/migrations}"

db() {
  mariadb --host="$DB_HOST" --port="$DB_PORT" --user=root "$DB_NAME" "$@"
}

db <<'SQL'
CREATE TABLE IF NOT EXISTS schema_migrations (
  name VARCHAR(150) NOT NULL PRIMARY KEY,
  applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
SQL

for file in "$MIGRATION_DIR"/*.sql; do
  name="$(basename "$file")"
  applied="$(db -Nse "SELECT 1 FROM schema_migrations WHERE name='$name'")"
  if [ -z "$applied" ]; then
    db < "$file"
    db -e "INSERT INTO schema_migrations (name) VALUES ('$name')"
  fi
done

db <<SQL
CREATE USER IF NOT EXISTS 'propexit'@'%' IDENTIFIED BY '$DB_PASSWORD';
GRANT SELECT, INSERT ON propexit.editorial_images TO 'propexit'@'%';
GRANT SELECT ON propexit.editorial_editors TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.editorial_items TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.editorial_paths TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.editorial_revisions TO 'propexit'@'%';
GRANT SELECT, INSERT ON propexit.editorial_audit TO 'propexit'@'%';
ALTER USER 'propexit'@'%' IDENTIFIED BY '$DB_PASSWORD';
GRANT SELECT, INSERT, UPDATE ON propexit.consultation_cases TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.accounts TO 'propexit'@'%';
GRANT SELECT, INSERT ON propexit.case_events TO 'propexit'@'%';
GRANT SELECT, INSERT ON propexit.audit_events TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.clients TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.cases TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.case_notes TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.case_documents TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.case_followups TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.case_proposals TO 'propexit'@'%';
GRANT SELECT, INSERT, UPDATE ON propexit.case_proposal_versions TO 'propexit'@'%';
GRANT SELECT, INSERT ON propexit.case_proposal_milestones TO 'propexit'@'%';
SQL
