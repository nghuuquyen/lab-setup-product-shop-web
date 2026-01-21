# Virtual Host Setup for myshop.local

## ✅ Setup Complete!

Your project is now configured to use the virtual host `myshop.local`.

## Project Structure

```
xampp-docker/
├── htdocs/
│   └── myshop.local/        # Your shop application
│       └── index.html       # Product listing page
├── apache/
│   └── vhosts/
│       └── myshop.local.conf  # Virtual host configuration
├── api/
│   └── product-apis/        # Express API
└── docker-compose.yml       # Updated with vhost mounting
```

## How It Works

1. **Virtual Host File**: [apache/vhosts/myshop.local.conf](apache/vhosts/myshop.local.conf)
   - Defines `myshop.local` domain
   - Points to `/var/www/html/myshop.local` inside container

2. **Docker Mount**: The vhost config is mounted into the Apache container
   ```yaml
   volumes:
     - ./apache/vhosts:/etc/apache2/sites-available
   ```

3. **Apache Configuration**: Apache is configured to:
   - Enable mod_rewrite
   - Enable the myshop.local site
   - Serve from the correct document root

## Access Your Site

Since you've already configured your hosts file to point `myshop.local` to `127.0.0.1`, you can now access:

- **Main Site**: http://myshop.local
- **API**: http://localhost:3000/api/products
- **phpMyAdmin**: http://localhost:8081

## Testing

1. **Test the domain**:
   ```bash
   curl -I http://myshop.local
   ```

2. **Open in browser**: http://myshop.local

3. **Verify Apache is serving the correct directory**:
   - You should see your product listing page
   - Check browser console - API calls should work

## Troubleshooting

### Site Not Loading
```bash
# Check if Apache container is running
docker-compose ps

# Check Apache logs
docker logs apache_php --tail 50

# Restart Apache
docker-compose restart apache
```

### Check Virtual Host is Enabled
```bash
# Enter Apache container
docker exec -it apache_php bash

# List enabled sites
ls -la /etc/apache2/sites-enabled/

# Check if myshop.local.conf is symlinked
ls -la /etc/apache2/sites-enabled/myshop.local.conf
```

### 403 Forbidden Error
Make sure permissions are correct:
```bash
# Set proper permissions
chmod -R 755 htdocs/myshop.local
```

## Next Steps

1. ✅ Virtual host configured
2. ✅ index.html moved to myshop.local folder
3. ✅ Apache restarted

Now you can:
- Start the API: `cd api/product-apis && npm start`
- Seed the database: `cd api/product-apis && npm run seed`
- Visit: http://myshop.local
