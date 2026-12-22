UPDATE cases c
JOIN consultation_cases cc ON cc.id = c.consultation_id
SET c.service = cc.service,
    c.updated_at = c.updated_at
WHERE c.service <> cc.service;
