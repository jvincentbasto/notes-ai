# Setup Production

## Setup Production Build Command

```json
  // package.json scripts 

  "scripts": {
    "auth:prod": "npx @convex-dev/auth --prod",
    "deploy": "npx convex deploy --cmd 'npm run build'"
  }
  
```

## Setup Convex Deployment Envs

```bash
  # Convex
    # Navigate to Convex
    # Goto Settings -> Url & Deploy Key
      # Generate Deploy Keys

    # Goto Environment Variables
      # Add your api key (openai api key)

```

## Setup Deployment On Vercel

```bash
  # Vercel
    # Select your repo for deployment
    # on Section: Build and Deployment
      # Set Build Command
        npx convex deploy --cmd 'npm run build'
        # or
        npm run deploy

    # on Section: Environment Variables
      # Navigate to Convex -> Settings -> URL & Deploy Keys
        # on Section: Deploy Keys
          CONVEX_DEPLOY_KEY=<your_convex_deploy_keys>
        # on Section: Deployment URL
          NEXT_PUBLIC_CONVEX_URL=<your_deployment_url>

    # --> Deploy your app
```

## Setup Authentication in Production

```json
  // package.json scripts 

  "scripts": {
    "auth:prod": "npx @convex-dev/auth --prod"
  }
  
  // check your .env.local, sometimes it replaces your dev envs with the produciton
```

```bash
  # On your terminal, run
    npx @convex-dev/auth --prod
    # or
    npm run auth:prod

  # then enter your production url when prompted
    https://<your_deployed_url_on_vercel>

  # this will setup convex auth envs in your convex project for production
    JWKS=""
    JWT_PRIVATE_KEY=""
    SITE_URL=""
```
