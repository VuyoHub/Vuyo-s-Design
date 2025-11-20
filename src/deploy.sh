#!/bin/bash

# Vuyo Portfolio - GitHub & Vercel Deployment Script
# This script helps you quickly commit and push your portfolio to GitHub

echo "🚀 Vuyo Portfolio Deployment Script"
echo "===================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null
then
    echo "❌ Git is not installed. Please install Git first:"
    echo "   - Windows: https://git-scm.com"
    echo "   - Mac: brew install git"
    echo "   - Linux: sudo apt-get install git"
    exit 1
fi

echo "✅ Git is installed"
echo ""

# Check if this is a git repository
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already initialized"
fi

echo ""
echo "📝 Current Git status:"
git status --short

echo ""
read -p "Do you want to commit all changes? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]
then
    # Add all files
    echo "📦 Adding all files..."
    git add .
    echo "✅ Files added"
    
    # Get commit message
    echo ""
    read -p "Enter commit message (or press Enter for default): " commit_message
    
    if [ -z "$commit_message" ]
    then
        commit_message="Update portfolio"
    fi
    
    # Commit
    echo "💾 Committing changes..."
    git commit -m "$commit_message"
    echo "✅ Changes committed"
    
    # Check if remote exists
    if git remote | grep -q 'origin'; then
        echo ""
        echo "🌐 Remote 'origin' already exists"
        git remote -v
        
        echo ""
        read -p "Do you want to push to GitHub? (y/n): " -n 1 -r
        echo ""
        
        if [[ $REPLY =~ ^[Yy]$ ]]
        then
            echo "🚀 Pushing to GitHub..."
            
            # Check if main branch exists, if not rename current branch
            current_branch=$(git branch --show-current)
            if [ "$current_branch" != "main" ]; then
                echo "📝 Renaming branch to 'main'..."
                git branch -M main
            fi
            
            git push -u origin main
            echo "✅ Pushed to GitHub!"
        fi
    else
        echo ""
        echo "🔗 No remote repository configured"
        echo "Please follow these steps:"
        echo ""
        echo "1. Create a new repository on GitHub: https://github.com/new"
        echo "2. Run these commands (replace YOUR_USERNAME):"
        echo ""
        echo "   git remote add origin https://github.com/YOUR_USERNAME/vuyo-portfolio.git"
        echo "   git branch -M main"
        echo "   git push -u origin main"
        echo ""
    fi
else
    echo "❌ Commit cancelled"
    exit 0
fi

echo ""
echo "===================================="
echo "✅ Deployment process complete!"
echo ""
echo "Next steps:"
echo "1. ✅ Code is committed to Git"
echo "2. 🌐 Push to GitHub (if not done yet)"
echo "3. 🚀 Deploy to Vercel: https://vercel.com/new"
echo ""
echo "📚 For detailed instructions, see GITHUB_SETUP.md"
echo "===================================="
