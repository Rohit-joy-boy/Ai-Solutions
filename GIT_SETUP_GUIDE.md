# Git Setup and Push Guide

## Git is Not Installed

You need to install Git first before pushing your code.

---

## Option 1: Install Git for Windows (Recommended)

### Step 1: Download Git
1. Go to: https://git-scm.com/download/win
2. Download "64-bit Git for Windows Setup"
3. Run the installer

### Step 2: Installation Settings
- ✅ Use default settings
- ✅ Select "Git from the command line and also from 3rd-party software"
- ✅ Use "Windows' default console window"
- ✅ Click through all defaults

### Step 3: Restart Terminal
After installation:
1. Close this terminal/PowerShell
2. Open a new PowerShell window
3. Test: `git --version`

---

## Option 2: Install via Chocolatey (Faster)

If you have Chocolatey package manager:

```powershell
choco install git -y
```

Then restart your terminal.

---

## After Git is Installed

### Step 1: Configure Git (First Time)

```powershell
git config --global user.name "Rohit Khadka"
git config --global user.email "your.email@example.com"
```

Replace with your actual email.

---

### Step 2: Initialize Git Repository

```powershell
# Navigate to your project folder
cd C:\Users\Acer\Downloads\ai_solution_web

# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - AI-Solution full stack application"
```

---

### Step 3: Create GitHub Repository

**Option A - Using GitHub Website:**

1. Go to: https://github.com/new
2. Repository name: `ai-solution-website`
3. Description: "Full-stack AI services website - CET333 Project"
4. Choose: Public or Private
5. **DO NOT** initialize with README (we have code already)
6. Click "Create repository"

**Option B - Using GitHub Desktop:**

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in
3. File → Add Local Repository
4. Choose your project folder
5. Publish repository

---

### Step 4: Push to GitHub

After creating the repository on GitHub, you'll get a URL like:
`https://github.com/yourusername/ai-solution-website.git`

```powershell
# Add remote origin
git remote add origin https://github.com/yourusername/ai-solution-website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Quick Complete Guide (After Git Installed)

```powershell
# 1. Configure Git (first time only)
git config --global user.name "Rohit Khadka"
git config --global user.email "your.email@example.com"

# 2. Initialize repository
git init

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit - AI-Solution full stack application"

# 5. Add remote (replace with your GitHub URL)
git remote add origin https://github.com/yourusername/ai-solution-website.git

# 6. Push
git branch -M main
git push -u origin main
```

---

## Alternative: GitHub Desktop (No Terminal Needed)

**Easiest method for beginners:**

1. **Download GitHub Desktop**
   - https://desktop.github.com/
   - Install and sign in with GitHub account

2. **Add Your Project**
   - File → Add Local Repository
   - Choose: `C:\Users\Acer\Downloads\ai_solution_web`
   - Click "Add Repository"

3. **Publish to GitHub**
   - Click "Publish repository" button
   - Name: `ai-solution-website`
   - Description: "CET333 Project - Full Stack AI Website"
   - Choose Public or Private
   - Click "Publish Repository"

**Done! Your code is now on GitHub!**

---

## Troubleshooting

### "Git is not recognized"
- **Solution:** Git not installed. Install from https://git-scm.com/download/win
- Restart terminal after installation

### "Authentication failed"
- **Solution:** Use GitHub Desktop OR generate a Personal Access Token
- GitHub.com → Settings → Developer Settings → Personal Access Tokens

### "Permission denied (publickey)"
- **Solution:** Use HTTPS instead of SSH
- Or set up SSH keys: https://docs.github.com/en/authentication

### "Repository already exists"
- **Solution:** Use a different name or delete the existing repo

---

## After Successfully Pushing

Your code will be available at:
```
https://github.com/yourusername/ai-solution-website
```

You can:
- ✅ Share the link with instructors
- ✅ Add it to your resume/portfolio
- ✅ Show it to potential employers
- ✅ Continue development from any computer

---

## Next Steps (Optional)

### Add a README.md

```markdown
# AI-Solution Website

Full-stack enterprise AI services website built with React, TypeScript, and Node.js.

## Features
- 11 responsive pages
- AI-powered chatbot
- Admin dashboard with analytics
- Contact form with validation
- Modern tech stack (React 18, TypeScript, tRPC)

## Tech Stack
- Frontend: React 18.3, TypeScript, Tailwind CSS
- Backend: Node.js, Express, tRPC
- Database: Drizzle ORM, PostgreSQL
- AI: GPT-4o-mini integration

## Setup
```bash
npm install
npm run dev
```

## Demo
Visit: http://localhost:3000

## Project
CET333 Product Development - Final Year Project
```

Save as `README.md` in project root, then:
```powershell
git add README.md
git commit -m "Add README"
git push
```

---

## Summary

**Before you can push:**
1. Install Git: https://git-scm.com/download/win
2. Restart terminal
3. Configure Git with your name and email
4. Initialize repository
5. Create GitHub repository
6. Push code

**Easiest method:**
- Use GitHub Desktop (no terminal commands needed)
- Download: https://desktop.github.com/

---

**Need help? Let me know once Git is installed and I'll help you push!** 🚀
