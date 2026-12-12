-- Tables for vidhyodhaya_db (images are saved as files, not in the database)

CREATE TABLE IF NOT EXISTS admins (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username        VARCHAR(50)  NOT NULL UNIQUE,
    email           VARCHAR(150) NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    failed_attempts TINYINT UNSIGNED NOT NULL DEFAULT 0,
    locked_until    DATETIME NULL,
    role            ENUM('super','admin') NOT NULL DEFAULT 'admin',
    permissions     TEXT NULL,
    is_active       TINYINT(1) NOT NULL DEFAULT 1,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Password reset links (only a hash of the token is saved)
CREATE TABLE IF NOT EXISTS password_resets (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    admin_id   INT UNSIGNED NOT NULL,
    token_hash CHAR(64) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX (token_hash),
    FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Simple key / value settings (email, brand)
CREATE TABLE IF NOT EXISTS settings (
    skey   VARCHAR(60) PRIMARY KEY,
    svalue TEXT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- SEO details for each website page
CREATE TABLE IF NOT EXISTS seo_pages (
    page_key           VARCHAR(30) PRIMARY KEY,
    meta_title         VARCHAR(255) NOT NULL DEFAULT '',
    meta_description   VARCHAR(500) NOT NULL DEFAULT '',
    primary_keywords   TEXT NULL,
    secondary_keywords TEXT NULL,
    seo_content        TEXT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Messages from the Contact and Admission forms
CREATE TABLE IF NOT EXISTS enquiries (
    id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    type       ENUM('admission','contact') NOT NULL DEFAULT 'contact',
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NULL,
    phone      VARCHAR(20)  NULL,
    class_name VARCHAR(100) NULL,
    child_age  VARCHAR(30)  NULL,
    child_name VARCHAR(100) NULL,
    message    TEXT NOT NULL,
    status     ENUM('new','read') NOT NULL DEFAULT 'new',
    ip         VARCHAR(45) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    archived_at DATETIME NULL,
    archived_by VARCHAR(50) NULL,
    INDEX (status),
    INDEX (type),
    INDEX (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
