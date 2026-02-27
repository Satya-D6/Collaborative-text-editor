# GitHub Upload Instructions

## Quick Upload (Recommended)

### Step 1: Open Command Prompt (cmd.exe)
DO NOT use PowerShell as it has Docker Desktop integration that interferes with git commands.

```
Windows Key + R
Type: cmd
Press Enter
```

### Step 2: Run the Upload Script
```
cd c:\Users\satya\Downloads\task-13
upload_to_github.bat
```

This script will:
1. Initialize git repository
2. Add all files
3. Create initial commit
4. Add GitHub remote
5. Push to GitHub

### Step 3: Authenticate with GitHub
When prompted, authenticate using:
- **Option 1**: Personal Access Token (PAT)
  - Go to GitHub Settings > Developer Settings > Personal Access Tokens
  - Create a new token with `repo` scope
  - Copy and paste the token when prompted

- **Option 2**: GitHub CLI authentication
  - Install GitHub CLI: `https://cli.github.com/`
  - Run: `gh auth login`
  - Follow the interactive prompts

- **Option 3**: SSH Keys
  - Set up SSH keys: `https://docs.github.com/en/authentication/connecting-to-github-with-ssh`
  - Use SSH URL instead of HTTPS

---

## Manual Steps (If Script Doesn't Work)

### Open Command Prompt (cmd.exe)

```cmd
cd /d c:\Users\satya\Downloads\task-13
```

### Initialize Git

```cmd
git init
```

### Add All Files

```cmd
git add .
```

### Create Commit

```cmd
git commit -m "Initial commit: Collaborative text editor with Docker support"
```

### Add Remote Repository

```cmd
git remote add origin https://github.com/Satya-D6/Collaborative-text-editor.git
```

### Rename Branch to Main

```cmd
git branch -M main
```

### Push to GitHub

```cmd
git push -u origin main
```

When prompted for credentials, use your GitHub username and personal access token (or password if 2FA is not enabled).

---

## Verify Upload

Once complete, verify your repository:

1. Go to: `https://github.com/Satya-D6/Collaborative-text-editor`
2. You should see all your files uploaded
3. Check the commits tab to verify your initial commit

---

## What Gets Uploaded

The following will be uploaded to GitHub:

✅ **Included:**
- Source code (src/)
- Configuration files (package.json, tsconfig.json, vite.config.ts, etc.)
- Docker files (Dockerfile, docker-compose.yml, nginx.conf)
- Documentation files (README.md, etc.)
- Other project files

❌ **Excluded** (by .gitignore):
- node_modules/ (dependencies)
- dist/ (build output)
- .vscode/ (local settings)
- .idea/ (IDE settings)
- *.log (log files)
- .DS_Store (macOS files)

---

## After Upload

### Update Repository Settings

1. Go to: `https://github.com/Satya-D6/Collaborative-text-editor/settings`

2. **Add Description**:
   - Description: "Production-grade real-time collaborative text editor with Docker support"
   - Website: (if you have one)

3. **Add Topics** (Tags):
   - collaborative-editing
   - crdt
   - yjs
   - react
   - typescript
   - docker
   - websocket

4. **Configure Visibility**:
   - Choose Public or Private based on your preference

5. **Enable Features**:
   - ✅ Issues (for bug reports)
   - ✅ Discussions (for feature requests)
   - ✅ Projects (for task tracking)
   - ✅ Wiki (for documentation)

### Add Topics to README

The repository topics help others discover your project on GitHub.

### Share Your Project

Once uploaded, you can share:
- Repository URL: `https://github.com/Satya-D6/Collaborative-text-editor`
- Clone command: `git clone https://github.com/Satya-D6/Collaborative-text-editor.git`

---

## Troubleshooting

### "fatal: not a git repository"

**Solution**: Run `git init` first:
```cmd
git init
git add .
git commit -m "Initial commit"
```

### "fatal: 'origin' does not appear to be a 'git' repository"

**Solution**: Add the remote:
```cmd
git remote add origin https://github.com/Satya-D6/Collaborative-text-editor.git
git push -u origin main
```

### "Permission denied" or "Authentication failed"

**Solution**: 
1. Make sure you've authenticated: `git config --global user.email "your@email.com"`
2. Use GitHub Personal Access Token instead of password
3. Or set up SSH keys

### "The remote repository does not exist" / "404"

**Solution**: Make sure the repository exists on GitHub at:
`https://github.com/Satya-D6/Collaborative-text-editor`

### "Updates were rejected"

**Solution**: Pull first, then push:
```cmd
git pull origin main
git push origin main
```

---

## Next Steps

After uploading:

1. **Document**: Add more documentation if needed
2. **CI/CD**: Set up GitHub Actions for automated testing
3. **Releases**: Create releases for different versions
4. **Issues**: Enable issue templates for bug reports
5. **Contributing**: Add CONTRIBUTING.md guide
6. **License**: Choose and add LICENSE file (MIT is already mentioned)

---

## Additional Resources

- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub CLI](https://cli.github.com/)
- [Personal Access Tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

---

**Last Updated**: February 27, 2026

For more help, visit: `https://docs.github.com/en/github/importing-your-projects-to-github/importing-a-repository-with-github-importer`
