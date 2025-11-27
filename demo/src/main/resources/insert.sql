-- =====================================================
-- Academic ERP - INSERT SAMPLE DATA Script
-- =====================================================
-- This script inserts sample data for testing and development
-- Run this script AFTER creating all tables
-- =====================================================

USE academic_erp;

-- =====================================================
-- Clear existing data (optional - use with caution)
-- =====================================================
-- SET FOREIGN_KEY_CHECKS = 0;
-- TRUNCATE TABLE student_course_selection_selected_courses;
-- TRUNCATE TABLE course_prerequisites;
-- TRUNCATE TABLE student_completed_courses;
-- TRUNCATE TABLE student_course_selection;
-- TRUNCATE TABLE course;
-- TRUNCATE TABLE student;
-- TRUNCATE TABLE professor;
-- SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- 1. INSERT PROFESSORS
-- =====================================================
INSERT INTO professor (name) VALUES
('Dr. Robert Smith'),
('Prof. Emily Johnson'),
('Dr. Michael Chen'),
('Prof. Sarah Williams'),
('Dr. David Brown'),
('Prof. Lisa Anderson'),
('Dr. James Wilson'),
('Prof. Maria Garcia');

-- =====================================================
-- 2. INSERT STUDENTS
-- =====================================================
INSERT INTO student (name, email, roll_number, picture_url) VALUES
('John Doe', 'john.doe@example.com', 'CS2021001', 'https://i.pravatar.cc/150?img=1'),
('Jane Smith', 'jane.smith@example.com', 'CS2021002', 'https://i.pravatar.cc/150?img=2'),
('Alice Johnson', 'alice.johnson@example.com', 'CS2021003', 'https://i.pravatar.cc/150?img=3'),
('Bob Williams', 'bob.williams@example.com', 'CS2021004', 'https://i.pravatar.cc/150?img=4'),
('Charlie Brown', 'charlie.brown@example.com', 'CS2021005', 'https://i.pravatar.cc/150?img=5'),
('Diana Prince', 'diana.prince@example.com', 'CS2021006', 'https://i.pravatar.cc/150?img=6'),
('Eve Davis', 'eve.davis@example.com', 'CS2021007', 'https://i.pravatar.cc/150?img=7'),
('Frank Miller', 'frank.miller@example.com', 'CS2021008', 'https://i.pravatar.cc/150?img=8');

-- =====================================================
-- 3. INSERT COURSES
-- =====================================================
INSERT INTO course (name, description, credits, capacity, professor_id) VALUES
-- Semester 1 Courses
('Introduction to Programming', 'Learn Python programming basics, data types, control structures, and functions', 4, 60, 1),
('Discrete Mathematics', 'Mathematical foundations for computer science including logic, sets, and graph theory', 4, 50, 2),
('Computer Organization', 'Understanding computer architecture, assembly language, and hardware components', 4, 45, 3),
('English Communication', 'Develop professional communication skills for technical writing and presentations', 3, 40, 4),

-- Semester 2 Courses
('Data Structures', 'Arrays, linked lists, stacks, queues, trees, and graphs with algorithm analysis', 4, 50, 1),
('Object-Oriented Programming', 'OOP concepts using Java: inheritance, polymorphism, encapsulation, and abstraction', 4, 50, 2),
('Database Management Systems', 'SQL, relational database design, normalization, and transaction management', 4, 45, 5),
('Web Technologies', 'HTML, CSS, JavaScript, and modern web development frameworks', 4, 40, 6),

-- Semester 3 Courses
('Algorithms', 'Advanced algorithm design and analysis: sorting, searching, dynamic programming', 4, 45, 1),
('Operating Systems', 'Process management, memory management, file systems, and concurrency', 4, 45, 3),
('Computer Networks', 'Network protocols, TCP/IP, routing, and network security fundamentals', 4, 40, 7),
('Software Engineering', 'SDLC, design patterns, testing, and project management methodologies', 4, 40, 4),

-- Semester 4 Courses
('Machine Learning', 'Supervised and unsupervised learning, neural networks, and deep learning basics', 4, 35, 2),
('Cloud Computing', 'AWS, Azure, containerization, microservices, and cloud architecture', 4, 35, 6),
('Mobile App Development', 'Android and iOS development using React Native and Flutter', 4, 30, 8),
('Cybersecurity', 'Network security, cryptography, ethical hacking, and security best practices', 4, 30, 7);

-- =====================================================
-- 4. INSERT COURSE PREREQUISITES
-- =====================================================
-- Data Structures requires Introduction to Programming
INSERT INTO course_prerequisites (course_id, prerequisites_id) VALUES
(5, 1),  -- Data Structures requires Intro to Programming

-- OOP requires Introduction to Programming
(6, 1),  -- OOP requires Intro to Programming

-- Algorithms requires Data Structures
(9, 5),  -- Algorithms requires Data Structures

-- Operating Systems requires Data Structures
(10, 5), -- Operating Systems requires Data Structures

-- Machine Learning requires Algorithms and Database
(13, 9), -- Machine Learning requires Algorithms
(13, 7), -- Machine Learning requires Database

-- Cloud Computing requires Web Technologies and Database
(14, 8), -- Cloud Computing requires Web Technologies
(14, 7), -- Cloud Computing requires Database

-- Mobile App Development requires OOP and Web Technologies
(15, 6), -- Mobile App Dev requires OOP
(15, 8); -- Mobile App Dev requires Web Technologies

-- =====================================================
-- 5. INSERT COMPLETED COURSES (Student History)
-- =====================================================
-- John Doe completed Semester 1 & 2 courses
INSERT INTO student_completed_courses (student_id, completed_courses_id) VALUES
(1, 1),  -- John completed Intro to Programming
(1, 2),  -- John completed Discrete Math
(1, 3),  -- John completed Computer Organization
(1, 4),  -- John completed English Communication
(1, 5),  -- John completed Data Structures
(1, 6),  -- John completed OOP
(1, 7),  -- John completed Database
(1, 8);  -- John completed Web Technologies

-- Jane Smith completed Semester 1 courses
INSERT INTO student_completed_courses (student_id, completed_courses_id) VALUES
(2, 1),  -- Jane completed Intro to Programming
(2, 2),  -- Jane completed Discrete Math
(2, 3),  -- Jane completed Computer Organization
(2, 4);  -- Jane completed English Communication

-- Alice Johnson completed Semester 1 & 2 courses
INSERT INTO student_completed_courses (student_id, completed_courses_id) VALUES
(3, 1), (3, 2), (3, 3), (3, 4),
(3, 5), (3, 6), (3, 7), (3, 8);

-- Bob Williams completed only Semester 1
INSERT INTO student_completed_courses (student_id, completed_courses_id) VALUES
(4, 1), (4, 2), (4, 3), (4, 4);

-- =====================================================
-- 6. INSERT COURSE SELECTIONS (Current Semester)
-- =====================================================
-- John Doe's selection for Semester 3
INSERT INTO student_course_selection (student_id) VALUES (1);
INSERT INTO student_course_selection_selected_courses (student_course_selection_id, selected_courses_id) VALUES
(1, 9),  -- Algorithms
(1, 10), -- Operating Systems
(1, 11), -- Computer Networks
(1, 12); -- Software Engineering

-- Jane Smith's selection for Semester 2
INSERT INTO student_course_selection (student_id) VALUES (2);
INSERT INTO student_course_selection_selected_courses (student_course_selection_id, selected_courses_id) VALUES
(2, 5),  -- Data Structures
(2, 6),  -- OOP
(2, 7),  -- Database
(2, 8);  -- Web Technologies

-- Alice Johnson's selection for Semester 3
INSERT INTO student_course_selection (student_id) VALUES (3);
INSERT INTO student_course_selection_selected_courses (student_course_selection_id, selected_courses_id) VALUES
(3, 9),  -- Algorithms
(3, 10), -- Operating Systems
(3, 11), -- Computer Networks
(3, 12); -- Software Engineering

-- =====================================================
-- Verify Data Insertion
-- =====================================================
SELECT 'Data insertion complete!' AS status;

-- Show counts
SELECT 'Professors' AS table_name, COUNT(*) AS count FROM professor
UNION ALL
SELECT 'Students', COUNT(*) FROM student
UNION ALL
SELECT 'Courses', COUNT(*) FROM course
UNION ALL
SELECT 'Prerequisites', COUNT(*) FROM course_prerequisites
UNION ALL
SELECT 'Completed Courses', COUNT(*) FROM student_completed_courses
UNION ALL
SELECT 'Course Selections', COUNT(*) FROM student_course_selection
UNION ALL
SELECT 'Selected Courses', COUNT(*) FROM student_course_selection_selected_courses;

-- =====================================================
-- Sample Queries for Verification
-- =====================================================

-- View all courses with their professors
-- SELECT c.name AS course_name, c.credits, p.name AS professor_name
-- FROM course c
-- LEFT JOIN professor p ON c.professor_id = p.id;

-- View students with their completed courses count
-- SELECT s.name, s.email, COUNT(scc.completed_courses_id) AS completed_count
-- FROM student s
-- LEFT JOIN student_completed_courses scc ON s.id = scc.student_id
-- GROUP BY s.id;

-- View course prerequisites
-- SELECT c1.name AS course, c2.name AS prerequisite
-- FROM course_prerequisites cp
-- JOIN course c1 ON cp.course_id = c1.id
-- JOIN course c2 ON cp.prerequisites_id = c2.id;
