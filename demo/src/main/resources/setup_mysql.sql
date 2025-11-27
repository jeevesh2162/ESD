-- =====================================================
-- Academic ERP - MySQL Database Setup Script (XAMPP)
-- =====================================================

-- Step 1: Create Database
CREATE DATABASE IF NOT EXISTS academic_erp
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- Step 2: Use Database
USE academic_erp;

-- =====================================================
-- Tables will be created automatically by Hibernate
-- when the Spring Boot application starts
-- =====================================================

-- Verify setup
SELECT 'Database setup complete!' AS status;
SHOW TABLES;