-- =====================================================
-- Academic ERP - ALTER TABLES Script
-- =====================================================
-- This script contains ALTER statements for modifying existing tables
-- Run this script when you need to modify the database schema
-- =====================================================

USE academic_erp;

-- =====================================================
-- Example ALTER Statements
-- Uncomment and modify as needed
-- =====================================================

-- Add new column to student table
-- ALTER TABLE student ADD COLUMN phone_number VARCHAR(20);
-- ALTER TABLE student ADD COLUMN date_of_birth DATE;
-- ALTER TABLE student ADD COLUMN address TEXT;

-- Add new column to course table
-- ALTER TABLE course ADD COLUMN course_code VARCHAR(20) UNIQUE;
-- ALTER TABLE course ADD COLUMN semester VARCHAR(20);
-- ALTER TABLE course ADD COLUMN year INTEGER;

-- Add new column to professor table
-- ALTER TABLE professor ADD COLUMN email VARCHAR(255) UNIQUE;
-- ALTER TABLE professor ADD COLUMN department VARCHAR(100);

-- Modify existing columns
-- ALTER TABLE course MODIFY COLUMN description VARCHAR(1000);
-- ALTER TABLE student MODIFY COLUMN roll_number VARCHAR(100);

-- Add indexes for better performance
-- ALTER TABLE student ADD INDEX idx_name (name);
-- ALTER TABLE course ADD INDEX idx_credits (credits);

-- Add constraints
-- ALTER TABLE student ADD CONSTRAINT chk_email CHECK (email LIKE '%@%');
-- ALTER TABLE course ADD CONSTRAINT chk_credits CHECK (credits > 0 AND credits <= 6);
-- ALTER TABLE course ADD CONSTRAINT chk_capacity CHECK (capacity > 0 AND capacity <= 100);

-- =====================================================
-- Actual ALTER Statements (if needed)
-- =====================================================

-- Example: Add picture_url if not exists (handled by Hibernate, but here for reference)
-- ALTER TABLE student ADD COLUMN IF NOT EXISTS picture_url VARCHAR(500);

-- Example: Add timestamps if not exists
-- ALTER TABLE professor ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
-- ALTER TABLE professor ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

-- =====================================================
-- Drop columns (use with caution)
-- =====================================================
-- ALTER TABLE student DROP COLUMN phone_number;

-- =====================================================
-- Rename columns
-- =====================================================
-- ALTER TABLE student CHANGE COLUMN roll_number student_id VARCHAR(50);

-- =====================================================
-- Add foreign key constraints (if not already added)
-- =====================================================
-- ALTER TABLE course 
--     ADD CONSTRAINT fk_course_professor 
--     FOREIGN KEY (professor_id) REFERENCES professor(id) ON DELETE SET NULL;

-- =====================================================
-- Drop foreign key constraints
-- =====================================================
-- ALTER TABLE course DROP FOREIGN KEY fk_course_professor;

-- =====================================================
-- Modify table engine or charset
-- =====================================================
-- ALTER TABLE student ENGINE=InnoDB;
-- ALTER TABLE student CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

SELECT 'ALTER script ready. Uncomment statements as needed.' AS status;
