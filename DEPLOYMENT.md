# Deploying Codea Studio Code to DigitalOcean App Platform

This guide explains how to deploy the web version of Codea Studio Code to DigitalOcean App Platform.

## Prerequisites

- A DigitalOcean account
- The `doctl` CLI tool (optional, for CLI deployment)
- Git repository hosted on GitHub, GitLab, or similar

## Deployment Methods

### Method 1: Using the DigitalOcean Web Console (Recommended)

1. **Connect Your Repository**
   - Go to [DigitalOcean Apps](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect your GitHub/GitLab account
   - Select this repository

2. **Configure Build & Deploy**
   - DigitalOcean will detect the `.do/app.yaml` configuration file
   - Review the settings:
     - Build Command: `npm install && npm run compile-web`
     - Run Command: `node scripts/code-web.js --host 0.0.0.0 --port ${PORT:-8080}`
     - HTTP Port: 8080

3. **Review Resources**
   - Instance Size: Basic (512MB RAM, 1 vCPU) - ~$5/month
   - You can upgrade later if needed

4. **Deploy**
   - Click "Next" through the configuration
   - Review and click "Create Resources"
   - Wait for the build and deployment to complete

### Method 2: Using doctl CLI

```bash
# Install doctl if you haven't already
# See: https://docs.digitalocean.com/reference/doctl/how-to/install/

# Authenticate
doctl auth init

# Create the app
doctl apps create --spec .do/app.yaml

# Get app ID from the output and monitor deployment
doctl apps list

# View logs
doctl apps logs <app-id> --type=build
doctl apps logs <app-id> --type=run
```

### Method 3: Manual Configuration (Without app.yaml)

If you prefer not to use the app.yaml file:

1. Create a new app in DigitalOcean
2. Connect your repository
3. Configure manually:
   - **Build Command**: `npm install && npm run compile-web`
   - **Run Command**: `node scripts/code-web.js --host 0.0.0.0 --port ${PORT:-8080}`
   - **HTTP Port**: `8080`
   - **Environment Variables**:
     - `NODE_ENV=production`

## Alternative: Using code-server (Codea Studio Code Server)

For a more production-ready deployment using the Codea Studio Code server:

Update the run command in `.do/app.yaml`:

```yaml
run_command: node scripts/code-server.js
```

And set the environment variable:
```yaml
envs:
  - key: VSCODE_SERVER_PORT
    value: "${PORT:-8080}"
```

## Post-Deployment

1. **Access Your App**
   - Your app will be available at: `https://your-app-name.ondigitalocean.app`

2. **Custom Domain** (Optional)
   - Go to your app settings
   - Add your custom domain
   - Update DNS records as instructed

3. **Scaling**
   - Monitor performance in the DigitalOcean dashboard
   - Scale up instance size if needed
   - Add more instances for high availability

## Troubleshooting

### Build Failures

If the build fails:
- Check build logs: `doctl apps logs <app-id> --type=build`
- Ensure all dependencies are in `package.json`
- The build process can be memory-intensive; you may need to upgrade the instance size temporarily

### Runtime Issues

- Check runtime logs: `doctl apps logs <app-id> --type=run`
- Verify the PORT environment variable is correctly set
- Ensure the host is set to `0.0.0.0` (not `localhost`)

### Performance Optimization

For production use, consider:
1. Building the minified version:
   ```bash
   npm run minify-vscode-reh-web
   ```
2. Using a CDN for static assets
3. Enabling compression
4. Upgrading to a larger instance size

## Cost Estimation

- **Basic Instance** (512MB RAM): ~$5/month
- **Professional Instance** (1GB RAM): ~$12/month
- **Bandwidth**: First 1TB free, then $0.02/GB

## Security Considerations

- The web version runs in the browser and doesn't require authentication by default
- Consider adding authentication middleware if deploying publicly
- Use environment variables for sensitive configuration
- Enable HTTPS (automatically provided by DigitalOcean)

## Additional Resources

- [DigitalOcean App Platform Docs](https://docs.digitalocean.com/products/app-platform/)
- [Visual Studio Code Server Documentation](https://code.visualstudio.com/docs/remote/vscode-server) (upstream documentation)
