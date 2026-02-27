#!/bin/bash

# ============================================
# Collaborative Text Editor - GitHub Upload
# ============================================

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
PROJECT_DIR="c:\Users\satya\Downloads\task-13"
GITHUB_REPO="https://github.com/Satya-D6/Collaborative-text-editor.git"
REPO_NAME="Collaborative-text-editor"

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}GitHub Upload Script${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Change to project directory
cd "$PROJECT_DIR" || exit 1
echo -e "${YELLOW}[1/6]${NC} Changed to project directory: $PROJECT_DIR"

# Initialize git if needed
if [ ! -d .git ]; then
    echo -e "${YELLOW}[2/6]${NC} Initializing git repository..."
    git init
    if [ $? -ne 0 ]; then
        echo -e "${RED}ERROR: Failed to initialize git${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Git initialized${NC}"
else
    echo -e "${YELLOW}[2/6]${NC} Git repository already exists"
fi

# Add all files
echo -e "${YELLOW}[3/6]${NC} Adding files to staging area..."
git add .
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR: Failed to add files${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Files added${NC}"

# Create commit
echo -e "${YELLOW}[4/6]${NC} Creating commit..."
git commit -m "Initial commit: Collaborative text editor with Docker support and TypeScript fixes"
if [ $? -ne 0 ]; then
    echo -e "${YELLOW}WARNING: Commit may have failed or nothing to commit${NC}"
fi
echo -e "${GREEN}✓ Commit created${NC}"

# Add remote
echo -e "${YELLOW}[5/6]${NC} Setting up remote repository..."
git remote remove origin 2>/dev/null
git remote add origin "$GITHUB_REPO"
if [ $? -ne 0 ]; then
    echo -e "${RED}ERROR: Failed to add remote${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Remote added: $GITHUB_REPO${NC}"

# Rename branch and push
echo -e "${YELLOW}[6/6]${NC} Preparing to push to GitHub..."
git branch -M main 2>/dev/null
echo -e "${GREEN}Pushing to GitHub (you may be prompted for credentials)...${NC}"
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}✓ SUCCESS! Project uploaded to GitHub!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    echo -e "Repository: ${YELLOW}https://github.com/Satya-D6/${REPO_NAME}${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Visit your repository to verify the upload"
    echo "  2. Add a description in repository settings"
    echo "  3. Add topics (tags) to help discovery"
    echo "  4. Share your project!"
    echo ""
else
    echo ""
    echo -e "${RED}========================================${NC}"
    echo -e "${RED}ERROR: Failed to push to GitHub${NC}"
    echo -e "${RED}========================================${NC}"
    echo ""
    echo "Troubleshooting:"
    echo "  - Check your internet connection"
    echo "  - Verify your GitHub credentials"
    echo "  - Make sure the repository exists"
    echo "  - Check you have push permissions"
    echo ""
    echo "Try pushing manually:"
    echo "  git push -u origin main"
    echo ""
    exit 1
fi
