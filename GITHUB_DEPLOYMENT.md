# GitHub Deployment Guide

This guide will help you deploy the Community Time Banking System to GitHub.

## Prerequisites

- Git installed ([Download](https://git-scm.com/))
- GitHub account ([Create one](https://github.com/signup))
- Project folder ready

---

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **"New"** button (or go to `https://github.com/new`)
3. Fill in repository details:
   - **Repository name:** `community-time-banking-system`
   - **Description:** "Community Time Banking System - Exchange services using time as currency"
   - **Public/Private:** Public (for collaboration) or Private (for personal)
   - **Add README:** ❌ (we already have one)
   - **Add .gitignore:** ❌ (we have one)
   - **Choose a license:** MIT License ✅
4. Click **"Create repository"**

You'll see instructions like:

```
git remote add origin https://github.com/YOUR-USERNAME/community-time-banking-system.git
git branch -m main
git push -u origin main
```

---

## Step 2: Initialize Git Locally

Open **PowerShell** in your project folder:

```powershell
# Navigate to project
cd "Community Time Banking System"

# Initialize git repository
git init

# Configure git (one time)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Community Time Banking System

- Full-stack application with Express backend
- SQLite database
- Responsive frontend
- Complete documentation"

# Rename branch to main (if needed)
git branch -m master main
```

---

## Step 3: Connect to GitHub Repository

```powershell
# Add remote repository (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/community-time-banking-system.git

# Verify remote was added
git remote -v
# Should show:
# origin  https://github.com/YOUR-USERNAME/community-time-banking-system.git (fetch)
# origin  https://github.com/YOUR-USERNAME/community-time-banking-system.git (push)
```

---

## Step 4: Push to GitHub

```powershell
# Push code to GitHub (this may prompt for authentication)
git push -u origin main

# GitHub might open a browser for authentication
# Login with your GitHub credentials
```

**Troubleshooting authentication:**

If you get an authentication error, you can use:

- **Option A: Personal Access Token** (recommended for 2FA)
- **Option B: SSH Key**
- **Option C: Git Credential Manager**

For **Personal Access Token**:

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Create new token with `repo` scope
3. Use token as password when prompted

---

## Step 5: Verify Deployment

1. Go to `https://github.com/YOUR-USERNAME/community-time-banking-system`
2. Check that all files are there:
   - ✅ backend/
   - ✅ frontend/
   - ✅ docs/
   - ✅ README.md
   - ✅ .gitignore
   - ✅ LICENSE

---

## Making Future Updates

After making changes:

```powershell
# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push
```

---

## GitHub Features to Enable

### 1. GitHub Pages (for frontend demo)

1. Go to **Settings** → **Pages**
2. Select **main** branch, **/docs** or **/frontend** folder
3. Click **Save**
4. Site will be available at: `https://YOUR-USERNAME.github.io/community-time-banking-system`

(Note: This requires the frontend to be in `/docs` folder or special setup)

### 2. Issues & Discussions

- Enable in Settings → Features
- Good for tracking bugs and feature requests

### 3. GitHub Actions (CI/CD)

- Automatic testing on push
- Create workflow file in `.github/workflows/`

### 4. Releases

- Create releases for production versions
- Tag versions with v1.0.0, v1.1.0, etc.

---

## Setting Up GitHub Actions (Optional)

Create `.github/workflows/node.js.yml`:

```yaml
name: Node.js CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [14.x, 16.x, 18.x]

    steps:
      - uses: actions/checkout@v2
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v2
        with:
          node-version: ${{ matrix.node-version }}

      - run: cd backend && npm ci
      - run: cd backend && npm test
```

---

## Continuous Deployment to Heroku (Optional)

1. Create Heroku app:

   ```bash
   heroku login
   heroku create your-app-name
   ```

2. Add GitHub integration in Heroku Dashboard
3. Enable auto-deploy on push to main

---

## Important Notes

### Never Commit

- ❌ `.env` files (environment variables)
- ❌ `node_modules/` folder (install with npm install)
- ❌ Database files (`.db` files)
- ✅ `.env.example` (template only)

These are in `.gitignore`

### Add to README

Update your GitHub repository README.md with:

```markdown
## Quick Start

1. Fork and clone the repository
2. Install backend dependencies: `cd backend && npm install`
3. Install frontend (no install needed)
4. Copy `.env.example` to `.env`
5. Start backend: `npm start`
6. Start frontend: `python -m http.server 8000`
7. Open http://localhost:8000
```

---

## Sharing & Collaboration

### Share Repository Link

```
https://github.com/YOUR-USERNAME/community-time-banking-system
```

### Invite Collaborators

1. Settings → Collaborators
2. Search for GitHub username
3. Send invitation

### General Public Access

- Make repository Public (everyone can view)
- Keep Private (only invited users)

---

## GitHub CLI (Alternative Method)

If you have [GitHub CLI](https://cli.github.com/) installed:

```powershell
# Login to GitHub
gh auth login

# Create repository directly
gh repo create community-time-banking-system --public --source=. --remote=origin --push

# Automatically pushes code!
```

---

## Next Steps

1. ✅ Create GitHub repository
2. ✅ Initialize git locally
3. ✅ Push code
4. ✅ Verify on GitHub
5. 📖 Customize README with badges
6. 🚀 Enable GitHub Pages
7. 🔄 Set up CI/CD
8. 📢 Share with others

---

## Useful GitHub URLs

| Item            | URL                                                                            |
| --------------- | ------------------------------------------------------------------------------ |
| Your Repository | `https://github.com/YOUR-USERNAME/community-time-banking-system`               |
| Clone           | `git clone https://github.com/YOUR-USERNAME/community-time-banking-system.git` |
| Issues          | `https://github.com/YOUR-USERNAME/community-time-banking-system/issues`        |
| Pull Requests   | `https://github.com/YOUR-USERNAME/community-time-banking-system/pulls`         |
| Settings        | `https://github.com/YOUR-USERNAME/community-time-banking-system/settings`      |

---

**You're ready to deploy to GitHub!** 🚀
