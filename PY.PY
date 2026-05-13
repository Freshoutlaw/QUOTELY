 #!/usr/bin/env python3
"""
Scaffold script for the Small Business CRM MVP (Next.js + Paystack).
Run this script in an empty project folder to generate the directory structure.
"""

import os
import sys
from pathlib import Path

# Base directory (current working directory)
BASE_DIR = Path.cwd()

def create_file(path, content=""):
    """Create a file with optional content, skipping if it already exists."""
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Created: {path}")
    else:
        print(f"Skipped (already exists): {path}")

def main():
    print(f"Scaffolding project in: {BASE_DIR}")

    # ----- Root files -----
    create_file(BASE_DIR / ".env.local", "# Add your environment variables here\n")
    create_file(BASE_DIR / ".gitignore", """
# dependencies
node_modules
/.pnp
.pnp.js
.yarn/install-state.gz

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
""")
    create_file(BASE_DIR / "next.config.js", "/** @type {import('next').NextConfig} */\nconst nextConfig = {\n  reactStrictMode: true,\n}\n\nmodule.exports = nextConfig\n")
    create_file(BASE_DIR / "package.json", """{
  "name": "smallbiz-crm",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  }
}
""")
    create_file(BASE_DIR / "README.md", "# Small Business CRM MVP\n\nBuilt with Next.js + Paystack\n")

    # ----- Public folder -----
    create_file(BASE_DIR / "public" / ".gitkeep", "")

    # ----- src/ directory -----
    src = BASE_DIR / "src"

    # components
    components = src / "components"
    create_file(components / "Layout.js", "// Layout component with navigation\n")
    create_file(components / "DashboardStats.js", "// Dashboard stats cards\n")
    create_file(components / "ClientForm.js", "// Form to add/edit clients\n")
    create_file(components / "QuoteBuilder.js", "// Quote creation form\n")
    create_file(components / "QuoteStatusBadge.js", "// Badge for quote status\n")

    # pages
    pages = src / "pages"
    create_file(pages / "_app.js", "// Custom App with global styles, auth provider\n")
    create_file(pages / "_document.js", "// Custom Document\n")
    create_file(pages / "index.js", "// Landing page (or redirect)\n")
    create_file(pages / "login.js", "// Login / signup page\n")
    create_file(pages / "dashboard.js", "// Main dashboard\n")

    # pages/clients
    create_file(pages / "clients" / "index.js", "// List all clients\n")
    create_file(pages / "clients" / "[id].js", "// View/edit a single client\n")
    create_file(pages / "clients" / "new.js", "// Create new client\n")

    # pages/quotes
    create_file(pages / "quotes" / "index.js", "// List all quotes\n")
    create_file(pages / "quotes" / "[id].js", "// View a quote (public link)\n")
    create_file(pages / "quotes" / "new.js", "// Create new quote\n")
    create_file(pages / "quotes" / "edit" / "[id].js", "// Edit quote\n")

    # pages/settings
    create_file(pages / "settings" / "index.js", "// Subscription & billing\n")

    # pages/api
    api = pages / "api"

    # api/auth
    create_file(api / "auth" / "[...nextauth].js", "// NextAuth.js configuration\n")

    # api/clients
    create_file(api / "clients" / "index.js", "// GET (list), POST (create)\n")
    create_file(api / "clients" / "[id].js", "// GET, PUT, DELETE\n")

    # api/quotes
    create_file(api / "quotes" / "index.js", "// GET (list), POST (create)\n")
    create_file(api / "quotes" / "[id].js", "// GET, PUT, DELETE\n")
    create_file(api / "quotes" / "send.js", "// POST – send quote email\n")

    # api/subscriptions
    create_file(api / "subscriptions" / "initialize.js", "// POST – create Paystack subscription\n")
    create_file(api / "subscriptions" / "webhook.js", "// POST – handle Paystack events\n")

    # api/reminders
    create_file(api / "reminders" / "cron.js", "// Endpoint called by cron-job.org\n")

    # lib
    lib = src / "lib"
    create_file(lib / "db.js", "// Database connection (MongoDB / Prisma)\n")
    create_file(lib / "paystack.js", "// Paystack helper functions\n")
    create_file(lib / "email.js", "// Email sending (nodemailer, SendGrid, etc.)\n")
    create_file(lib / "auth.js", "// Custom auth helpers (if not using NextAuth)\n")
    create_file(lib / "constants.js", "// App constants (trial days, pricing)\n")

    # models
    models = src / "models"
    create_file(models / "User.js", "// User schema (Mongoose or similar)\n")
    create_file(models / "Client.js", "// Client schema\n")
    create_file(models / "Quote.js", "// Quote schema\n")

    # styles
    styles = src / "styles"
    create_file(styles / "globals.css", "/* Global styles / Tailwind imports */\n")

    # utils
    utils = src / "utils"
    create_file(utils / ".gitkeep", "")

    # ----- prisma/ directory (optional) -----
    prisma = BASE_DIR / "prisma"
    create_file(prisma / "schema.prisma", "// Prisma schema goes here\n")
    create_file(prisma / "migrations" / ".gitkeep", "")

    # ----- tests/ directory -----
    tests = BASE_DIR / "tests"
    create_file(tests / ".gitkeep", "")

    print("\nScaffolding complete! 🚀")
    print("Next steps:")
    print("  cd into your project folder")
    print("  npm install (or yarn)")
    print("  Set up your database and add environment variables to .env.local")
    print("  Start building!")

if __name__ == "__main__":
    main()