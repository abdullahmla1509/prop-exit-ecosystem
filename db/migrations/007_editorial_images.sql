CREATE TABLE IF NOT EXISTS editorial_images (
  name VARCHAR(40) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  uploaded_by BIGINT UNSIGNED NOT NULL REFERENCES accounts(id),
  uploaded_at DATETIME(3) NOT NULL,
  jpeg MEDIUMBLOB NOT NULL,
  INDEX editorial_image_upload (uploaded_at)
) ENGINE=InnoDB;