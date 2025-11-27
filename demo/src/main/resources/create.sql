-- =====================================================
-- Academic ERP - CREATE TABLES Script
-- =====================================================
-- This script creates all tables for the Academic ERP system
-- Run this script AFTER creating the database and user
-- =====================================================

USE academic_erp;

-- =====================================================
-- 1. PROFESSOR TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS professor (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 2. STUDENT TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS student (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    roll_number VARCHAR(50),
    picture_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_roll_number (roll_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 3. COURSE TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS course (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    credits INTEGER DEFAULT 4,
    capacity INTEGER DEFAULT 50,
    professor_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (professor_id) REFERENCES professor(id) ON DELETE SET NULL,
    INDEX idx_professor (professor_id),
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 4. STUDENT_COURSE_SELECTION TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS student_course_selection (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student(id) ON DELETE CASCADE,
    INDEX idx_student (student_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 5. STUDENT_COMPLETED_COURSES (Junction Table)
-- =====================================================
CREATE TABLE IF NOT EXISTS student_completed_courses (
    student_id BIGINT NOT NULL,
    completed_courses_id BIGINT NOT NULL,
    completed_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id, completed_courses_id),
    FOREIGN KEY (student_id) REFERENCES student(id) ON DELETE CASCADE,
    FOREIGN KEY (completed_courses_id) REFERENCES course(id) ON DELETE CASCADE,
    INDEX idx_student_completed (student_id),
    INDEX idx_course_completed (completed_courses_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 6. COURSE_PREREQUISITES (Junction Table - Self-Referencing)
-- =====================================================
CREATE TABLE IF NOT EXISTS course_prerequisites (
    course_id BIGINT NOT NULL,
    prerequisites_id BIGINT NOT NULL,
    PRIMARY KEY (course_id, prerequisites_id),
    FOREIGN KEY (course_id) REFERENCES course(id) ON DELETE CASCADE,
    FOREIGN KEY (prerequisites_id) REFERENCES course(id) ON DELETE CASCADE,
    INDEX idx_course_prereq (course_id),
    INDEX idx_prereq_course (prerequisites_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 7. STUDENT_COURSE_SELECTION_SELECTED_COURSES (Junction Table)
-- =====================================================
CREATE TABLE IF NOT EXISTS student_course_selection_selected_courses (
    student_course_selection_id BIGINT NOT NULL,
    selected_courses_id BIGINT NOT NULL,
    selection_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (student_course_selection_id, selected_courses_id),
    FOREIGN KEY (student_course_selection_id) REFERENCES student_course_selection(id) ON DELETE CASCADE,
    FOREIGN KEY (selected_courses_id) REFERENCES course(id) ON DELETE CASCADE,
    INDEX idx_selection (student_course_selection_id),
    INDEX idx_selected_course (selected_courses_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Verify Table Creation
-- =====================================================
SHOW TABLES;

SELECT 'All tables created successfully!' AS status;
