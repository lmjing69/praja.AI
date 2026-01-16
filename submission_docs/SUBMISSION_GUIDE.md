# Praja.AI - Source Code Submission Guide

## 📦 Hackathon Source Code Submission Instructions

You have **TWO OPTIONS** for submitting your source code:

---

## Option 1: Git Repository (Recommended)

### Step 1: Initialize Git (if not already done)

```bash
cd /home/lmjing/praja.AI
git init
git add .
git commit -m "Initial commit: Praja.AI - AI-Driven Grievance Platform"
```

### Step 2: Create GitHub Repository

**Option A: Via GitHub Website**
1. Go to https://github.com/new
2. Repository name: `praja-ai`
3. Description: "AI-Driven Citizen Grievance Intelligence Platform - Hackathon Submission"
4. Keep it **Public** (for judges)
5. Do NOT initialize with README (we already have one)
6. Click "Create repository"

**Option B: Via GitHub CLI**
```bash
gh repo create praja-ai --public --source=. --remote=origin --push
```

### Step 3: Push to GitHub

```bash
# Add remote (replace [your-username] with your GitHub username)
git remote add origin https://github.com/[your-username]/praja-ai.git

# Push code
git branch -M main
git push -u origin main
```

### Step 4: Verify

Open: `https://github.com/[your-username]/praja-ai`

**Checklist:**
- [ ] All source files visible
- [ ] README.md displays properly
- [ ] No node_modules/ folder (should be in .gitignore)
- [ ] Repository is PUBLIC

### Step 5: Submit Repository Link

**Submit this URL to hackathon organizers:**
```
https://github.com/[your-username]/praja-ai
```

---

## Option 2: Compressed Folder

### Step 1: Clean Build

```bash
cd /home/lmjing/praja.AI

# Remove unnecessary files
rm -rf node_modules/
rm -rf dist/
rm -rf .vite/
rm -rf .cache/
```

### Step 2: Create Archive

**Option A: ZIP (cross-platform)**
```bash
zip -r praja-ai-source-code.zip . -x "node_modules/*" -x "dist/*" -x ".git/*"
```

**Option B: TAR.GZ (smaller size)**
```bash
tar -czf praja-ai-source-code.tar.gz \
  --exclude=node_modules \
  --exclude=dist \
  --exclude=.git \
  --exclude=.cache \
  .
```

### Step 3: Verify Archive Contents

**For ZIP:**
```bash
unzip -l praja-ai-source-code.zip | head -20
```

**For TAR.GZ:**
```bash
tar -tzf praja-ai-source-code.tar.gz | head -20
```

**Expected structure:**
```
praja-ai-source-code/
├── src/
├── public/
├── .gemini/
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

### Step 4: Create Submission Package

Include these files:
```
submission-package/
├── praja-ai-source-code.zip (or .tar.gz)
├── PROJECT_REPORT.md (from .gemini/antigravity/brain/)
├── SETUP_INSTRUCTIONS.txt
└── DEMO_CREDENTIALS.txt
```

**SETUP_INSTRUCTIONS.txt:**
```
Praja.AI - Setup Instructions

1. Extract archive
2. Run: npm install
3. Run: npm run dev
4. Open: http://localhost:5173
5. Login with demo credentials

For full documentation, see README.md
```

**DEMO_CREDENTIALS.txt:**
```
Admin Access:
Email: admin@praja.ai  
Password: admin123

Citizen Access:
Email: rajesh@example.com
Password: password123
```

### Step 5: Test Extraction

```bash
# Create test directory
mkdir test-extraction
cd test-extraction

# Extract
unzip ../praja-ai-source-code.zip
# OR
tar -xzf ../praja-ai-source-code.tar.gz

# Test installation
npm install
npm run dev
```

### Step 6: Submit Archive

Upload `submission-package/` to hackathon submission portal.

---

## 📋 Pre-Submission Checklist

Before submitting, verify:

### Code Quality
- [ ] No console errors in browser
- [ ] All features working
- [ ] TypeScript compiles without errors
- [ ] No sensitive data (API keys, passwords)

### Documentation
- [ ] README.md is comprehensive
- [ ] Installation steps are clear
- [ ] Demo credentials provided
- [ ] All features documented

### Files Included
- [ ] Source code (src/)
- [ ] Configuration files
- [ ] package.json with dependencies
- [ ] README.md
- [ ] PROJECT_REPORT.md
- [ ] HACKATHON_SUMMARY.md

### Files Excluded
- [ ] node_modules/ (too large)
- [ ] dist/ (generated files)
- [ ] .env files (sensitive)
- [ ] IDE config (.vscode/, .idea/)

---

## 🔍 Submission Validation Commands

Run these before submitting:

```bash
# Check for console errors
npm run build

# Check TypeScript
npm run type-check

# Check file size (should be < 50MB without node_modules)
du -sh /home/lmjing/praja.AI

# Count lines of code
find src -name "*.tsx" -o -name "*.ts" -o -name "*.css" | xargs wc -l
```

---

## 📝 What Judges Will See

### Git Repository Submission
They will:
1. Clone your repository
2. Run `npm install`
3. Run `npm run dev`
4. Access http://localhost:5173
5. Test features using demo credentials
6. Review source code structure
7. Read README.md and PROJECT_REPORT.md

### Compressed Folder Submission
They will:
1. Extract archive
2. Follow SETUP_INSTRUCTIONS.txt
3. Run `npm install` and `npm run dev`
4. Test all features
5. Review code architecture

---

## 🎯 Quick Submission (Copy-Paste)

**For Git:**
```bash
cd /home/lmjing/praja.AI
git init
git add .
git commit -m "Praja.AI Hackathon Submission"
git remote add origin https://github.com/[username]/praja-ai.git
git push -u origin main
```

**For ZIP:**
```bash
cd /home/lmjing/praja.AI
zip -r ../praja-ai-submission.zip . -x "node_modules/*" -x "dist/*" -x ".git/*"
```

---

## ⚠️ Common Issues & Fixes

**Issue:** "ZIP file too large"  
**Fix:** Ensure node_modules/ excluded
```bash
zip -r praja-ai.zip . -x "node_modules/*"
```

**Issue:** "Git push rejected"  
**Fix:** Repository might exist, use force push (careful!)
```bash
git push -f origin main
```

**Issue:** "npm install fails after extraction"  
**Fix:** Ensure package.json included in archive

**Issue:** "Port 5173 already in use"  
**Fix:** Kill existing process or use different port
```bash
npx kill-port 5173
# OR
npm run dev -- --port 3000
```

---

## 📞 Support

If you encounter issues:
1. Check this guide first
2. Review README.md
3. Test extraction in clean directory
4. Contact hackathon organizers

---

**Repository URL Template:**
```
https://github.com/[your-username]/praja-ai
```

**Archive Name Convention:**
```
praja-ai-source-code-[your-team-name].zip
```

---

**Good luck with your submission! 🚀**

*Last updated: January 16, 2026*
