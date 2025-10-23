#!/bin/bash

# ==============================================================================
#   Firebase Studio: End-to-End Auto-Deployment Script
# ==============================================================================
#
# This script automates the entire process of validating the environment,
# building the project, committing changes to Git, and deploying to Firebase Hosting.
#
# Usage:
#   bash firebase-auto-deploy.sh
#
# ==============================================================================

# --- Configuration ---
# Exit immediately if a command exits with a non-zero status.
set -e

# --- Color Definitions ---
# Defines ANSI color codes for readable logs.
C_RESET='\033[0m'
C_RED='\033[0;31m'
C_GREEN='\033[0;32m'
C_YELLOW='\033[0;33m'
C_BLUE='\033[0;34m'
C_CYAN='\033[0;36m'
C_WHITE='\033[1;37m'

# --- Logging Helpers ---
# Helper function for logging messages with a specific color and phase.
log_phase() {
    echo -e "${C_YELLOW}
[== $1 ==]${C_RESET}"
}

log_info() {
    echo -e "${C_CYAN}> $1${C_RESET}"
}

log_success() {
    echo -e "${C_GREEN}✔ $1${C_RESET}"
}

log_error() {
    echo -e "${C_RED}✖ ERROR: $1${C_RESET}" >&2
    exit 1
}

# --- Script Functions ---

# Function to check for required command-line tools and display their versions.
# This ensures the build environment is set up correctly before proceeding.
check_environment() {
    log_phase "CHECK"
    
    local versions_summary=""
    
    # Check for Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js is not installed. Please install it to continue."
    fi
    NODE_VERSION=$(node -v)
    versions_summary+="Node version: $NODE_VERSION\n"
    log_info "Node.js found: $NODE_VERSION"

    # Check for npm
    if ! command -v npm &> /dev/null; then
        log_error "npm is not installed. Please install it to continue."
    fi
    NPM_VERSION=$(npm -v)
    versions_summary+="npm version: $NPM_VERSION\n"
    log_info "npm found: $NPM_VERSION"

    # Check for Git
    if ! command -v git &> /dev/null; then
        log_error "Git is not installed. Please install it to continue."
    fi
    GIT_VERSION=$(git --version)
    versions_summary+="Git version: ${GIT_VERSION#git version }\n"
    log_info "Git found: $GIT_VERSION"

    # Check for Firebase CLI
    if ! command -v firebase &> /dev/null; then
        log_error "Firebase CLI is not installed. Please run 'npm install -g firebase-tools'."
    fi
    FIREBASE_VERSION=$(firebase --version)
    versions_summary+="Firebase CLI version: $FIREBASE_VERSION"
    log_info "Firebase CLI found: $FIREBASE_VERSION"

    # Store versions for final summary
    export VERSIONS_SUMMARY="$versions_summary"
    log_success "Environment checks passed."
}

# Function to ensure Firebase configuration files exist.
check_firebase_config() {
    log_info "Verifying Firebase configuration..."
    if [ ! -f ".firebaserc" ]; then
        log_error "'.firebaserc' file not found. Please set up your Firebase project first with 'firebase use --add'."
    fi
    if [ ! -f "firebase.json" ]; then
        log_error "'firebase.json' file not found. Make sure your hosting configuration is defined."
    fi
    log_success "Firebase configuration files found."
}

# Function to install project dependencies using npm.
install_dependencies() {
    log_phase "INSTALL"
    log_info "Installing dependencies with npm..."
    npm install
    log_success "Dependencies are up to date."
}

# Function to build the project. It auto-detects the build command.
build_project() {
    log_phase "BUILD"
    
    local build_command=""
    
    # Detect Next.js project
    if [ -f "next.config.ts" ] || [ -f "next.config.js" ]; then
        log_info "Next.js project detected. Using 'npm run build'."
        build_command="npm run build"
    # Detect a generic build script in package.json
    elif grep -q '"build":' package.json; then
        log_info "Found 'build' script in package.json. Using 'npm run build'."
        build_command="npm run build"
    else
        log_error "Could not determine the build command. No 'build' script in package.json and not a Next.js project."
    fi

    log_info "Running build command: '$build_command'..."
    if $build_command; then
        export BUILD_STATUS="Success"
        log_success "Build completed successfully."
    else
        export BUILD_STATUS="Failure"
        log_error "Build failed. Please check the logs above."
    fi
}

# Function to commit and push changes to the current Git branch.
commit_and_push_changes() {
    log_phase "COMMIT & PUSH"
    
    # Get project and branch names for metadata
    PROJECT_NAME=$(node -p "require('./package.json').name")
    GIT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
    export GIT_BRANCH
    
    log_info "Staging all changes..."
    git add .
    
    if ! git diff-index --quiet HEAD --; then
        COMMIT_MSG="Auto-deploy: $PROJECT_NAME - $(date)"
        log_info "Committing changes with message: '$COMMIT_MSG'..."
        git commit -m "$COMMIT_MSG"
        COMMIT_HASH=$(git rev-parse --short HEAD)
        export COMMIT_HASH
        log_success "Changes committed with hash $COMMIT_HASH."
    else
        COMMIT_HASH=$(git rev-parse --short HEAD)
        export COMMIT_HASH
        log_info "No changes to commit. Current commit is $COMMIT_HASH."
    fi

    log_info "Pushing changes to branch '$GIT_BRANCH'..."
    git push origin "$GIT_BRANCH"
    log_success "Successfully pushed to origin/$GIT_BRANCH."
}

# Function to deploy the project to Firebase Hosting.
deploy_to_firebase() {
    log_phase "DEPLOY"
    log_info "Deploying to Firebase Hosting..."
    
    # Run the deployment command and capture the output
    DEPLOY_OUTPUT=$(firebase deploy --only hosting)
    
    # Extract Hosting URL from the deployment output
    HOSTING_URL=$(echo "$DEPLOY_OUTPUT" | grep 'Hosting URL:' | awk '{print $3}')
    
    if [ -n "$HOSTING_URL" ]; then
        export HOSTING_URL
        log_success "Deployment to Firebase Hosting successful."
        log_info "Hosting URL: $HOSTING_URL"
    else
        log_error "Could not find Hosting URL in deployment output. Deployment may have failed."
    fi
}

# Function to display a final summary of the entire process.
print_summary() {
    log_phase "DONE"
    echo -e "${C_WHITE}
+------------------------------------------+
|         Deployment Summary               |
+------------------------------------------+${C_RESET}"
    echo -e "${C_CYAN}Environment Versions:${C_RESET}\n$VERSIONS_SUMMARY"
    echo -e "${C_CYAN}Build Status:         ${C_GREEN}${BUILD_STATUS}${C_RESET}"
    echo -e "${C_CYAN}Commit Hash:          ${C_RESET}${COMMIT_HASH}"
    echo -e "${C_CYAN}Pushed to Branch:     ${C_RESET}${GIT_BRANCH}"
    echo -e "${C_CYAN}Firebase Deployed URL:${C_RESET} ${C_BLUE}${HOSTING_URL}${C_RESET}"
    echo -e "${C_WHITE}
+------------------------------------------+${C_RESET}"
}

# --- Main Execution Logic ---
# The main function orchestrates the entire deployment pipeline.
main() {
    check_environment
    check_firebase_config
    install_dependencies
    build_project
    commit_and_push_changes
    deploy_to_firebase
    print_summary
}

# Run the main function
main
