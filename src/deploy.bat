@echo off
REM Vuyo Portfolio - GitHub & Vercel Deployment Script for Windows
REM This script helps you quickly commit and push your portfolio to GitHub

echo.
echo ================================
echo Vuyo Portfolio Deployment Script
echo ================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Git is not installed. Please install Git first:
    echo    Download from: https://git-scm.com
    echo.
    pause
    exit /b 1
)

echo [OK] Git is installed
echo.

REM Check if this is a git repository
if not exist .git (
    echo [INIT] Initializing Git repository...
    git init
    echo [OK] Git repository initialized
) else (
    echo [OK] Git repository already initialized
)

echo.
echo Current Git status:
git status --short

echo.
set /p commit_choice="Do you want to commit all changes? (y/n): "

if /i "%commit_choice%"=="y" (
    REM Add all files
    echo.
    echo [ADD] Adding all files...
    git add .
    echo [OK] Files added
    
    REM Get commit message
    echo.
    set /p commit_message="Enter commit message (or press Enter for default): "
    
    if "%commit_message%"=="" (
        set commit_message=Update portfolio
    )
    
    REM Commit
    echo.
    echo [COMMIT] Committing changes...
    git commit -m "%commit_message%"
    echo [OK] Changes committed
    
    REM Check if remote exists
    git remote | find "origin" >nul
    if errorlevel 1 (
        echo.
        echo [INFO] No remote repository configured
        echo.
        echo Please follow these steps:
        echo.
        echo 1. Create a new repository on GitHub: https://github.com/new
        echo 2. Run these commands (replace YOUR_USERNAME):
        echo.
        echo    git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git
        echo    git branch -M main
        echo    git push -u origin main
        echo.
    ) else (
        echo.
        echo [INFO] Remote 'origin' already exists
        git remote -v
        
        echo.
        set /p push_choice="Do you want to push to GitHub? (y/n): "
        
        if /i "!push_choice!"=="y" (
            echo.
            echo [PUSH] Pushing to GitHub...
            
            REM Rename branch to main if needed
            for /f "tokens=*" %%i in ('git branch --show-current') do set current_branch=%%i
            if not "!current_branch!"=="main" (
                echo [BRANCH] Renaming branch to 'main'...
                git branch -M main
            )
            
            git push -u origin main
            echo [OK] Pushed to GitHub!
        )
    )
) else (
    echo [CANCELLED] Commit cancelled
    pause
    exit /b 0
)

echo.
echo ================================
echo [SUCCESS] Deployment process complete!
echo.
echo Next steps:
echo 1. [OK] Code is committed to Git
echo 2. [TODO] Push to GitHub (if not done yet)
echo 3. [TODO] Deploy to Vercel: https://vercel.com/new
echo.
echo For detailed instructions, see GITHUB_SETUP.md
echo ================================
echo.
pause
