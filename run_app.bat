@echo off
echo ==========================================
echo      BookCycle Setup & Startup Script
echo ==========================================

if not exist node_modules (
    echo [INFO] node_modules not found. Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies. Please check your internet connection or npm installation.
        pause
        exit /b %errorlevel%
    )
    echo [SUCCESS] Dependencies installed!
) else (
    echo [INFO] node_modules found. Skipping install...
)

echo.
echo [INFO] Starting BookCycle Application...
echo [INFO] Backend will run on http://localhost:5002
echo [INFO] Frontend will run on http://localhost:5173 (usually)
echo.

call npm run dev

if %errorlevel% neq 0 (
    echo [ERROR] Application stopped with an error.
    pause
)
