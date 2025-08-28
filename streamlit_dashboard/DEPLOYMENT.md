# Deployment Guide - BundlPay Dashboard

This guide provides instructions for deploying the BundlPay Dashboard in various environments.

## 🚀 Local Deployment

### Quick Start
```bash
# Navigate to project directory
cd streamlit_dashboard

# Install dependencies
pip install -r requirements.txt

# Run the application
streamlit run app.py
```

The dashboard will be available at `http://localhost:8501`

### Custom Configuration
```bash
# Run on custom port
streamlit run app.py --server.port 8080

# Run on all interfaces (for network access)
streamlit run app.py --server.address 0.0.0.0

# Run with custom configuration
streamlit run app.py --server.port 8501 --server.address 0.0.0.0
```

## ☁️ Streamlit Cloud Deployment

### Prerequisites
- GitHub account
- Streamlit Cloud account (free at share.streamlit.io)

### Steps
1. **Upload to GitHub**
   - Create a new repository on GitHub
   - Upload all project files including:
     - `app.py`
     - `requirements.txt`
     - `data/` folder with CSV files
     - `utils/` folder with utility modules

2. **Deploy on Streamlit Cloud**
   - Go to [share.streamlit.io](https://share.streamlit.io)
   - Click "New app"
   - Connect your GitHub repository
   - Set main file path: `app.py`
   - Click "Deploy"

3. **Configure Secrets (Optional)**
   - In Streamlit Cloud dashboard, go to app settings
   - Add Google Sheets API credentials in secrets:
   ```toml
   [gcp_service_account]
   type = "service_account"
   project_id = "your-project-id"
   private_key_id = "your-private-key-id"
   private_key = "your-private-key"
   client_email = "your-client-email"
   client_id = "your-client-id"
   auth_uri = "https://accounts.google.com/o/oauth2/auth"
   token_uri = "https://oauth2.googleapis.com/token"
   ```

## 🐳 Docker Deployment

### Dockerfile
Create a `Dockerfile` in the project root:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

EXPOSE 8501

HEALTHCHECK CMD curl --fail http://localhost:8501/_stcore/health

ENTRYPOINT ["streamlit", "run", "app.py", "--server.port=8501", "--server.address=0.0.0.0"]
```

### Build and Run
```bash
# Build Docker image
docker build -t bundlpay-dashboard .

# Run container
docker run -p 8501:8501 bundlpay-dashboard
```

### Docker Compose
Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  dashboard:
    build: .
    ports:
      - "8501:8501"
    volumes:
      - ./data:/app/data
    environment:
      - STREAMLIT_SERVER_PORT=8501
      - STREAMLIT_SERVER_ADDRESS=0.0.0.0
```

Run with: `docker-compose up`

## 🌐 Production Deployment

### Using Nginx Reverse Proxy

1. **Install Nginx**
   ```bash
   sudo apt update
   sudo apt install nginx
   ```

2. **Configure Nginx**
   Create `/etc/nginx/sites-available/bundlpay-dashboard`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:8501;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection "upgrade";
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }
   }
   ```

3. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/bundlpay-dashboard /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

### Using PM2 Process Manager

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Create PM2 Configuration**
   Create `ecosystem.config.js`:
   ```javascript
   module.exports = {
     apps: [{
       name: 'bundlpay-dashboard',
       script: 'streamlit',
       args: 'run app.py --server.port 8501 --server.address 0.0.0.0',
       cwd: '/path/to/streamlit_dashboard',
       instances: 1,
       autorestart: true,
       watch: false,
       max_memory_restart: '1G',
       env: {
         NODE_ENV: 'production'
       }
     }]
   };
   ```

3. **Start with PM2**
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

## 🔧 Environment Configuration

### Environment Variables
```bash
# Optional: Google Sheets API
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/credentials.json"

# Optional: Custom data directory
export DATA_DIR="/custom/data/path"

# Optional: Webhook settings
export DEFAULT_WEBHOOK_URL="https://your-webhook.com/chat"
```

### Streamlit Configuration
Create `.streamlit/config.toml`:

```toml
[server]
port = 8501
address = "0.0.0.0"
maxUploadSize = 200

[theme]
primaryColor = "#2196f3"
backgroundColor = "#ffffff"
secondaryBackgroundColor = "#f0f8ff"
textColor = "#262730"

[browser]
gatherUsageStats = false
```

## 📊 Monitoring and Logging

### Health Check Endpoint
Streamlit provides a health check at: `http://your-domain:8501/_stcore/health`

### Log Configuration
```bash
# View Streamlit logs
streamlit run app.py --logger.level debug

# PM2 logs
pm2 logs bundlpay-dashboard

# Docker logs
docker logs container-name
```

### Performance Monitoring
- Monitor memory usage: `htop` or `docker stats`
- Check response times: Use tools like Pingdom or UptimeRobot
- Database connections: Monitor Google Sheets API usage

## 🔒 Security Considerations

### HTTPS Setup
1. **Obtain SSL Certificate**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

2. **Auto-renewal**
   ```bash
   sudo crontab -e
   # Add: 0 12 * * * /usr/bin/certbot renew --quiet
   ```

### Firewall Configuration
```bash
# Allow HTTP and HTTPS
sudo ufw allow 80
sudo ufw allow 443

# Allow SSH (if needed)
sudo ufw allow 22

# Enable firewall
sudo ufw enable
```

### Access Control
- Implement authentication using Streamlit-Authenticator
- Use VPN for internal access
- Configure IP whitelisting in Nginx

## 🚨 Troubleshooting

### Common Deployment Issues

1. **Port Already in Use**
   ```bash
   # Find process using port
   sudo lsof -i :8501
   
   # Kill process
   sudo kill -9 PID
   ```

2. **Permission Denied**
   ```bash
   # Fix file permissions
   chmod +x app.py
   chown -R user:user /path/to/project
   ```

3. **Memory Issues**
   ```bash
   # Increase swap space
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   ```

4. **Google Sheets API Errors**
   - Verify credentials are correctly configured
   - Check API quotas and limits
   - Ensure sheets are publicly accessible or properly shared

### Performance Optimization

1. **Caching**
   - Use `@st.cache_data` for expensive operations
   - Cache Google Sheets API responses
   - Implement session state for user data

2. **Resource Limits**
   ```bash
   # Limit memory usage
   streamlit run app.py --server.maxUploadSize 50
   
   # Set worker processes
   gunicorn -w 4 -k uvicorn.workers.UvicornWorker app:app
   ```

## 📋 Deployment Checklist

### Pre-deployment
- [ ] Test application locally
- [ ] Verify all dependencies in requirements.txt
- [ ] Check data file permissions
- [ ] Test Google Sheets integration
- [ ] Validate webhook endpoints
- [ ] Review security settings

### Deployment
- [ ] Choose deployment method
- [ ] Configure environment variables
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Test SSL/HTTPS
- [ ] Verify firewall rules

### Post-deployment
- [ ] Test all functionality
- [ ] Monitor performance
- [ ] Set up alerts
- [ ] Document access procedures
- [ ] Train users
- [ ] Schedule maintenance

---

**Note**: Choose the deployment method that best fits your infrastructure and requirements. For development and testing, local deployment is sufficient. For production use, consider cloud deployment with proper security measures.

