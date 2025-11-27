# SQL Scripts Execution Guide

## 📋 Overview

This directory contains SQL scripts for setting up and managing the Academic ERP MySQL database.

## 📁 Files

1. **setup_mysql.sql** - Initial database and user creation
2. **create.sql** - Create all tables with proper schema
3. **alter.sql** - Modify existing tables (template)
4. **insert.sql** - Insert sample data for testing

## 🚀 Execution Order

### **Step 1: Setup Database & User**
```bash
mysql -u root -p < setup_mysql.sql
```

### **Step 2: Create Tables**
```bash
mysql -u erp_user -p academic_erp < create.sql
```

### **Step 3: Insert Sample Data**
```bash
mysql -u erp_user -p academic_erp < insert.sql
```

### **Step 4: Alter Tables (Optional)**
```bash
# Edit alter.sql first, then run:
mysql -u erp_user -p academic_erp < alter.sql
```

## 🔧 Alternative: Run All at Once

```bash
cd "C:\Users\SANDEEP KUMAR\Desktop\EDS\demo\src\main\resources"

# Run all scripts in order
mysql -u root -p < setup_mysql.sql
mysql -u erp_user -p academic_erp < create.sql
mysql -u erp_user -p academic_erp < insert.sql
```

## 📊 Verify Installation

```sql
-- Connect to database
mysql -u erp_user -p academic_erp

-- Check tables
SHOW TABLES;

-- Check data
SELECT COUNT(*) FROM student;
SELECT COUNT(*) FROM course;
SELECT COUNT(*) FROM professor;

-- View sample data
SELECT * FROM student LIMIT 5;
SELECT * FROM course LIMIT 5;
```

## 🗄️ Database Schema

### Tables Created:
1. `professor` - Professor information
2. `student` - Student information
3. `course` - Course details
4. `student_course_selection` - Current selections
5. `student_completed_courses` - Completed courses (junction)
6. `course_prerequisites` - Course prerequisites (junction)
7. `student_course_selection_selected_courses` - Selected courses (junction)

## 📝 Sample Data Included

- **8 Professors**
- **8 Students**
- **16 Courses** (across 4 semesters)
- **Course Prerequisites** (realistic dependencies)
- **Completed Courses** (student history)
- **Course Selections** (current semester)

## ⚠️ Important Notes

1. **Password**: Default password is `erp_password` - change in production
2. **Data Loss**: `insert.sql` includes commented TRUNCATE statements - use carefully
3. **Hibernate**: Spring Boot will also manage schema with `ddl-auto=update`
4. **Backup**: Always backup before running ALTER statements

## 🔄 Reset Database

To completely reset the database:

```sql
DROP DATABASE IF EXISTS academic_erp;
```

Then re-run all scripts from Step 1.

## 📞 Troubleshooting

### Connection Issues
```bash
# Check MySQL service
# Windows: Services → MySQL80 → Start

# Test connection
mysql -u erp_user -p
```

### Permission Issues
```sql
-- Grant all privileges again
GRANT ALL PRIVILEGES ON academic_erp.* TO 'erp_user'@'localhost';
FLUSH PRIVILEGES;
```

### Character Set Issues
```sql
-- Verify charset
SHOW CREATE DATABASE academic_erp;

-- Should show: utf8mb4
```
