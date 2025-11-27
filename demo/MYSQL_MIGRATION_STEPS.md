# MySQL Migration Instructions

## ✅ **Step 1: Create Database and User**

Since your MySQL root user has a password, we need to create a dedicated user for the application.

1. Open **phpMyAdmin**: [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Click on the **SQL** tab.
3. Paste and run this script:

```sql
-- Create Database
CREATE DATABASE IF NOT EXISTS academic_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create User
CREATE USER IF NOT EXISTS 'erp_user'@'localhost' IDENTIFIED BY 'erp_password';

-- Grant Permissions
GRANT ALL PRIVILEGES ON academic_erp.* TO 'erp_user'@'localhost';

-- Apply Changes
FLUSH PRIVILEGES;
```

---

## ✅ **Step 2: Restart Application**

1. Stop the current application (Ctrl+C).
2. Run:
   ```bash
   cd C:\Users\SANDEEP KUMAR\Desktop\EDS\demo
   ./mvnw clean spring-boot:run
   ```

---

## ✅ **Step 3: Verify**

1. Application should start without errors.
2. Tables will be created automatically.
3. You can verify tables in phpMyAdmin under `academic_erp` database.

---

## ⚠️ **Troubleshooting**

If you still get "Access Denied":
1. Make sure you ran the SQL script successfully.
2. Check if `erp_user` exists in phpMyAdmin > User accounts.
