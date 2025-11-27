-- =====================================================
-- MySQL Setup Script
-- Run this in phpMyAdmin SQL tab or MySQL Workbench
-- =====================================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS academic_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 2. Create User (erp_user / erp_password)
CREATE USER IF NOT EXISTS 'erp_user'@'localhost' IDENTIFIED BY 'erp_password';

-- 3. Grant Permissions
GRANT ALL PRIVILEGES ON academic_erp.* TO 'erp_user'@'localhost';

-- 4. Apply Changes
FLUSH PRIVILEGES;

SELECT 'Setup Complete! You can now start the Spring Boot App.' as status;
