-- Optional Hostinger MySQL / MariaDB Schema Reference
-- Run this in Hostinger phpMyAdmin if migrating from the built-in JSON store to MySQL.

CREATE TABLE IF NOT EXISTS roles (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  label VARCHAR(100) NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role_id CHAR(36),
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS enquiries (
  id CHAR(36) PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  company_name VARCHAR(190) NOT NULL,
  business_email VARCHAR(190) NOT NULL,
  phone_number VARCHAR(60) NOT NULL,
  country VARCHAR(100) NOT NULL,
  company_type VARCHAR(120),
  service_required VARCHAR(120) NOT NULL,
  product_type VARCHAR(150),
  message TEXT NOT NULL,
  source VARCHAR(80) NOT NULL DEFAULT 'Consultation Form',
  status VARCHAR(40) NOT NULL DEFAULT 'New',
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
  assigned_to CHAR(36) NULL,
  follow_up_date DATE NULL,
  submitted_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
);
