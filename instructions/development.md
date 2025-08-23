# Setup development

## Initialize convex

```json
  // package.json scripts 

  "scripts": {
    "convex:dev": "npx convex dev"
  }
  
```

```bash
  npx convex dev
  # or
  npm run convex:dev

  # this will create a project in your convex account
  # this will also create an env.local file for convex envs
```

## Run Developmeent

```json
  // package.json scripts 

  // install "concurrently" to simultaneously run commands
  // npm install --save-dev concurrently

  "scripts": {
    "dev": "next dev --turbopack",
    "convex:dev": "npx convex dev",
    "next:dev": "concurrently \"npm run convex:dev\" \"npm run dev\""
  }
  
```

```bash
  # Must run simultaneously
    npx convex dev
    npm run dev
  
  # or
    npm run next:dev
```

## Setup Convex Authentication Envs

```json
  // package.json scripts 

  "scripts": {
    "auth:dev": "npx @convex-dev/auth",
    "auth:prod": "npx @convex-dev/auth --prod"
  }
  
```

```bash
  npx @convex-dev/auth
  # or
  npm run auth:dev
  
  # then enter your local url when prompted
    http://localhost:3000 
  
  # this will setup convex auth envs in your convex project
    JWKS=""
    JWT_PRIVATE_KEY=""
    SITE_URL=""

```

## Setup Openai Env

```bash
  # Openai (platform.openai.com)
  # NOTE: payment maybe required
    # Create account, setup payment (if no free tier)
    # Setup organization, setup project (if no default)
    # Generate an api key (project api key)

  # Convex
    # Create account
    # Setup project 
      # terminal
        npx convex dev 
    # Goto Settings -> Environment Variables -> add your api key 
      # (openai or any ai provider that depends on your setup)
        OPENAI_API_KEY=""

```
