@echo off
echo Starting Academic ERP Backend...
echo.
echo Skipping tests to avoid database connection issues...
echo.
cd /d "%~dp0"
call mvnw.cmd spring-boot:run -DskipTests
