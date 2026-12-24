CREATE TABLE IF NOT EXISTS editorial_editors (
 account_id BIGINT UNSIGNED PRIMARY KEY REFERENCES accounts(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS editorial_items (
 id VARCHAR(24) PRIMARY KEY,
 version INT UNSIGNED NOT NULL DEFAULT 0,
 draft JSON NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS editorial_paths (
 path VARCHAR(100) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
 owner VARCHAR(24) NOT NULL REFERENCES editorial_items(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS editorial_revisions (
 item VARCHAR(24) NOT NULL REFERENCES editorial_items(id),
 version INT UNSIGNED NOT NULL,
 path VARCHAR(100) CHARACTER SET ascii COLLATE ascii_bin NOT NULL REFERENCES editorial_paths(path),
 copy JSON NOT NULL,
 starts DATETIME(3) NOT NULL,
 ends DATETIME(3),
 cancelled BOOLEAN NOT NULL DEFAULT FALSE,
 modified DATETIME(3),
 PRIMARY KEY(item,version),
 INDEX visible_releases(cancelled,starts,ends,item),
 INDEX path_history(path,cancelled,starts)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS editorial_audit (
 item VARCHAR(24) NOT NULL REFERENCES editorial_items(id),
 version INT UNSIGNED NOT NULL,
 actor BIGINT UNSIGNED REFERENCES accounts(id),
 operation VARCHAR(24) NOT NULL,
 recorded DATETIME(3) NOT NULL,
 payload JSON NOT NULL,
 PRIMARY KEY(item,version)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

START TRANSACTION;

INSERT INTO editorial_items(id,draft) VALUES
('grace','{"slug":"request-developer-grace-period","title":"How to request a developer grace period","excerpt":"Start with the exact payment you are concerned about and a date you can realistically propose.","author":"PropExit","sections":[{"anchor":"checklist","heading":"Your checklist","lines":["Find the current amount, stated due date and latest developer statement or notice.","Ask whether a partial payment, charge or change to the next scheduled instalment would apply.","Keep the written response and track the original deadline while the request is pending."],"list":true},{"anchor":"project-status","heading":"Check the project status","lines":["If you need to check the official status of a Dubai project, look it up separately from your payment statement."],"list":false}],"sources":[{"label":"Dubai Land Department Project Status Enquiry","url":"https://dubailand.gov.ae/en/eservices/real-estate-project-status-landing/","publisher":"Dubai Land Department","type":"official","anchor":"project-status"}],"featured":true,"service":true,"related":[]}'),
('notice','{"slug":"record-developer-payment-notice","title":"How to record a developer payment notice","excerpt":"Build a dated record of delivery, payment dates and supporting documents before discussing a grace period.","author":"PropExit","sections":[{"anchor":"delivery","heading":"Save the original message","lines":["Keep the complete notice and attachments. Record the sender, delivery channel and the time you received it. For a portal message, save the delivery screen alongside the file."],"list":false},{"anchor":"dates","heading":"Put each date on its own line","lines":["Separate the date printed on the notice from the delivery date, payment due date and any response deadline. Copy the wording next to each date. Mark missing dates as unknown."],"list":false},{"anchor":"payments","heading":"Match the payment records","lines":["Add the instalment reference, amount requested and statement date. Attach any receipt with its payment date and reference. Note discrepancies to raise during the grace period discussion."],"list":false}],"sources":[],"featured":false,"service":true,"related":["grace"]}')
ON DUPLICATE KEY UPDATE id=VALUES(id);
INSERT INTO editorial_paths(path,owner) VALUES
('/guides/request-developer-grace-period','grace'),('/articles/record-developer-payment-notice','notice')
ON DUPLICATE KEY UPDATE path=VALUES(path);
INSERT INTO editorial_revisions(item,version,path,copy,starts)
 SELECT id,0,'/guides/request-developer-grace-period',draft,UTC_TIMESTAMP(3) FROM editorial_items
 WHERE id='grace' AND version=0
 ON DUPLICATE KEY UPDATE item=VALUES(item);
INSERT INTO editorial_audit(item,version,operation,recorded,payload)
 SELECT id,0,IF(id='grace','cutover','seed'),UTC_TIMESTAMP(3),draft FROM editorial_items WHERE version=0
 ON DUPLICATE KEY UPDATE item=VALUES(item);
COMMIT;
