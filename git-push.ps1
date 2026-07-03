# Git Push Script for AI-Solution Project
# Run this script in a NEW PowerShell window after Git installation

Write-Host "🚀 AI-Solution Git Setup and Push Script" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Step 1: Verify Git is installed
Write-Host "Step 1: Checking Git installation..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✅ Git is installed: $gitVersion`n" -ForegroundColor Green
} catch {
    Write-Host "❌ Git not found. Please restart PowerShell and try again." -ForegroundColor Red
    Write-Host "If issue persists, close all terminals and open a new one.`n" -ForegroundColor Red
    exit 1
}

# Step 2: Configure Git
Write-Host "Step 2: Configuring Git..." -ForegroundColor Yellow
git config --global user.name "Rohit Khadka"
git config --global user.email "rohitkhadka@example.com"
Write-Host "✅ Git configured with name: Rohit Khadka`n" -ForegroundColor Green

# Step 3: Initialize repository (if not already done)
Write-Host "Step 3: Initializing Git repository..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "✅ Git repository already initialized`n" -ForegroundColor Green
} else {
    git init
    Write-Host "✅ Git repository initialized`n" -ForegroundColor Green
}

# Step 4: Add all files
Write-Host "Step 4: Adding files to Git..." -ForegroundColor Yellow
git add .
Write-Host "✅ All files added to staging area`n" -ForegroundColor Green

# Step 5: Show status
Write-Host "Step 5: Checking Git status..." -ForegroundColor Yellow
$status = git status --short
$fileCount = ($status | Measure-Object).Count
Write-Host "✅ $fileCount files ready to commit`n" -ForegroundColor Green

# Step 6: Create initial commit
Write-Host "Step 6: Creating initial commit..." -ForegroundColor Yellow
git commit -m "Initial commit - AI-Solution full stack application"
Write-Host "✅ Initial commit created`n" -ForegroundColor Green

# Step 7: Instructions for GitHub
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ LOCAL GIT REPOSITORY IS READY!" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "📋 NEXT STEPS TO PUSH TO GITHUB:" -ForegroundColor Yellow
Write-Host "`n1️⃣  Create a new repository on GitHub:" -ForegroundColor White
Write-Host "   • Go to: https://github.com/new" -ForegroundColor Cyan
Write-Host "   • Repository name: ai-solution-website" -ForegroundColor Cyan
Write-Host "   • Description: Full-stack AI services website - CET333 Project" -ForegroundColor Cyan
Write-Host "   • Choose Public or Private" -ForegroundColor Cyan
Write-Host "   • DO NOT initialize with README" -ForegroundColor Red
Write-Host "   • Click 'Create repository'" -ForegroundColor Cyan

Write-Host "`n2️⃣  After creating the repository, GitHub will show you a URL like:" -ForegroundColor White
Write-Host "   https://github.com/YOUR-USERNAME/ai-solution-website.git" -ForegroundColor Yellow

Write-Host "`n3️⃣  Copy that URL and run these commands:" -ForegroundColor White
Write-Host "   git remote add origin YOUR-GITHUB-URL" -ForegroundColor Cyan
Write-Host "   git branch -M main" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan

Write-Host "`n4️⃣  Example with a sample URL:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/rohitkhadka/ai-solution-website.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "💡 ALTERNATIVE: Use GitHub Desktop" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Download: https://desktop.github.com/" -ForegroundColor Cyan
Write-Host "Then: File → Add Local Repository → Publish" -ForegroundColor White

Write-Host "`n✅ Script completed successfully!`n" -ForegroundColor Green
