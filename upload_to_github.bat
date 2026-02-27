@echo off
REM ============================================
REM Collaborative Text Editor - GitHub Upload
REM ============================================

setlocal enabledelayedexpansion

REM Change to project directory
cd /d "c:\Users\satya\Downloads\task-13"

echo.
echo ============================================
echo Uploading to GitHub Repository
echo ============================================
echo.

REM Initialize Git if not already done
if not exist .git (
    echo [1] Initializing Git repository...
    git init
    if errorlevel 1 (
        echo ERROR: Failed to initialize git. Make sure Git is installed.
        pause
        exit /b 1
    )
    echo Git repository initialized successfully!
) else (
    echo [1] Git repository already exists, skipping init...
)

echo.
echo [2] Adding all files to staging area...
git add .
if errorlevel 1 (
    echo ERROR: Failed to add files.
    pause
    exit /b 1
)
echo Files added successfully!

echo.
echo [3] Creating initial commit...
git commit -m "Initial commit: Collaborative text editor with Docker support and TypeScript fixes"
if errorlevel 1 (
    echo WARNING: Commit may have failed or nothing to commit.
    REM Don't exit here, continue anyway
)
echo Commit created/verified!

echo.
echo [4] Adding remote origin...
git remote remove origin 2>nul
git remote add origin https://github.com/Satya-D6/Collaborative-text-editor.git
if errorlevel 1 (
    echo ERROR: Failed to add remote.
    pause
    exit /b 1
)
echo Remote origin added!

echo.
echo [5] Renaming branch to main...
git branch -M main
if errorlevel 1 (
    echo WARNING: Failed to rename branch, may already be main.
)
echo Branch setup complete!

echo.
echo [6] Pushing to GitHub...
echo Please authenticate when prompted...
git push -u origin main
if errorlevel 1 (
    echo ERROR: Failed to push to GitHub.
    echo Make sure:
    echo   - You have internet connection
    echo   - Your GitHub credentials are correct
    echo   - The repository exists and you have access
    pause
    exit /b 1
)

echo.
echo ============================================
echo SUCCESS! Project uploaded to GitHub!
echo ============================================
echo.
echo Repository: https://github.com/Satya-D6/Collaborative-text-editor
echo.
pause
