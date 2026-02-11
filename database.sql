
-- InetSolutions Database Schema

CREATE DATABASE IF NOT EXISTS inetsolutions_db;
USE inetsolutions_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    company VARCHAR(100),
    password VARCHAR(255) NOT NULL, -- In production, use HASHED passwords
    role ENUM('client', 'admin') DEFAULT 'client',
    status ENUM('active', 'pending', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- App Configuration Table
CREATE TABLE IF NOT EXISTS app_config (
    id INT PRIMARY KEY AUTO_INCREMENT,
    theme VARCHAR(20) DEFAULT 'indigo',
    seo_enabled BOOLEAN DEFAULT TRUE,
    analytics_enabled BOOLEAN DEFAULT TRUE,
    security_enabled BOOLEAN DEFAULT TRUE,
    image_enabled BOOLEAN DEFAULT TRUE,
    prompts_enabled BOOLEAN DEFAULT TRUE,
    video_enabled BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Services Visibility Table
CREATE TABLE IF NOT EXISTS services_visibility (
    service_id VARCHAR(50) PRIMARY KEY,
    is_active BOOLEAN DEFAULT TRUE
);

-- Seed Data (Admin Account)
INSERT INTO users (id, name, username, email, company, password, role, status) 
VALUES ('admin-1', 'System Admin', 'admin', 'admin@inetsolutions.in', 'InetSolutions', 'admin', 'admin', 'active')
ON DUPLICATE KEY UPDATE id=id;

-- Seed Data (Initial Config)
INSERT INTO app_config (id, theme) VALUES (1, 'indigo')
ON DUPLICATE KEY UPDATE id=id;