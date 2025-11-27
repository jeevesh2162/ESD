# MySQL Setup Instructions for XAMPP

## ✅ **Step 1: Start XAMPP MySQL**

1. Open **XAMPP Control Panel**
2. Click **"Start"** next to **MySQL**
3. Wait for it to turn green

---

## ✅ **Step 2: Create Database**

### **Option A: Using phpMyAdmin (Easiest)**

1. Open browser and go to: `http://localhost/phpmyadmin`
2. Click **"New"** in the left sidebar
3. Database name: `academic_erp`
4. Collation: `utf8mb4_unicode_ci`
5. Click **"Create"**

### **Option B: Using MySQL Command Line**

```bash
# Open XAMPP Shell or Command Prompt
cd C:\xampp\mysql\bin

# Login to MySQL (press Enter when asked for password - XAMPP has no password by default)
mysql.exe -u root -p

# Create database
CREATE DATABASE academic_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Verify
SHOW DATABASES;

# Exit
EXIT;
```

---

## ✅ **Step 3: Restart Your Spring Boot Application**

```bash
# Stop current application (Ctrl+C)

# Clean and rebuild
cd C:\Users\SANDEEP KUMAR\Desktop\EDS\demo
./mvnw clean install

# Start application
./mvnw spring-boot:run
```

---

## ✅ **Step 4: Verify**

1. Application should start without errors
2. Check logs for: `HikariPool-1 - Start completed`
3. Tables will be created automatically by Hibernate
4. Go to `http://localhost/phpmyadmin` and select `academic_erp` database
5. You should see all tables created!

---

## 📊 **Database Configuration**

Your application is now configured with:
- **Database**: `academic_erp`
- **Username**: `root`
- **Password**: (empty - XAMPP default)
- **Host**: `localhost:3306`

---

## ⚠️ **If You Get Connection Error**

Make sure:
1. ✅ XAMPP MySQL is running (green in control panel)
2. ✅ Database `academic_erp` exists
3. ✅ Port 3306 is not blocked by firewall

---

## 🎯 **What Changed**

- ❌ **Removed**: H2 database completely
- ✅ **Added**: MySQL connector
- ✅ **Configured**: MySQL connection for XAMPP
- ✅ **Updated**: Security config (removed H2 console)

Your data will now persist permanently in MySQL! 🚀
