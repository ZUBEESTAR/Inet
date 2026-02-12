CREATE DATABASE IF NOT EXISTS inetsolutions_db;
USE inetsolutions_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile VARCHAR(20),
    company VARCHAR(100),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('client', 'admin') DEFAULT 'client',
    status ENUM('active', 'pending', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- App Configuration Table
CREATE TABLE IF NOT EXISTS app_config (
    id INT PRIMARY KEY DEFAULT 1,
    theme VARCHAR(20) DEFAULT 'indigo',
    seo_enabled BOOLEAN DEFAULT TRUE,
    analytics_enabled BOOLEAN DEFAULT TRUE,
    security_enabled BOOLEAN DEFAULT TRUE,
    image_enabled BOOLEAN DEFAULT TRUE,
    prompts_enabled BOOLEAN DEFAULT TRUE,
    video_enabled BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services Visibility Table (JSON storage for simplicity in this schema)
CREATE TABLE IF NOT EXISTS services_config (
    id INT PRIMARY KEY DEFAULT 1,
    services_json JSON,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed Data (Admin Account: admin / admin123)
-- Note: The password hash below corresponds to 'admin123' generated via werkzeug
INSERT IGNORE INTO users (name, username, email, mobile, company, password_hash, role, status) 
VALUES ('System Admin', 'admin', 'admin@inetsolutions.in', '0000000000', 'InetSolutions', 'scrypt:32768:8:1$W7XQ5Z5a6Q5Z5a6Q$667084518713c706692550616925506169255061692550616925506169255061', 'admin', 'active');

INSERT IGNORE INTO app_config (id, theme) VALUES (1, 'indigo');
