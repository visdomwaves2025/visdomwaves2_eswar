const fs = require('fs');
const path = require('path');

// Your actual domain from the screenshot
const DOMAIN_PATH = 'https://erp.visdomwaves.com';

function fixPaths(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      fixPaths(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Fix all asset paths to use absolute URLs with your domain
      content = content.replace(/href="\.\/_next\//g, `href="${DOMAIN_PATH}/_next/`);
      content = content.replace(/src="\.\/_next\//g, `src="${DOMAIN_PATH}/_next/`);
      content = content.replace(/href="\.\/images\//g, `href="${DOMAIN_PATH}/images/`);
      content = content.replace(/src="\.\/images\//g, `src="${DOMAIN_PATH}/images/`);
      content = content.replace(/href="\.\/media\//g, `href="${DOMAIN_PATH}/media/`);
      content = content.replace(/src="\.\/media\//g, `src="${DOMAIN_PATH}/media/`);
      content = content.replace(/href="\.\/sidebar-icons\//g, `href="${DOMAIN_PATH}/sidebar-icons/`);
      content = content.replace(/src="\.\/sidebar-icons\//g, `src="${DOMAIN_PATH}/sidebar-icons/`);
      
      // Fix any remaining relative paths
      content = content.replace(/href="\.\/(?!http)/g, `href="${DOMAIN_PATH}/`);
      content = content.replace(/src="\.\/(?!http)/g, `src="${DOMAIN_PATH}/`);
      
      // Fix background-image URLs in inline styles
      content = content.replace(/background-image:\s*url\(["']?\.\/(?!http)/g, `background-image: url("${DOMAIN_PATH}/`);
      
      fs.writeFileSync(filePath, content);
      console.log(`Fixed paths in: ${filePath}`);
    }
  });
}

// Create optimized .htaccess for your domain
const htaccessContent = `RewriteEngine On

# Force HTTPS (optional but recommended)
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Handle client-side routing for Next.js
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Set proper MIME types
AddType text/css .css
AddType application/javascript .js
AddType image/svg+xml .svg
AddType application/json .json

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
    AddOutputFilterByType DEFLATE application/json
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
</IfModule>`;

console.log('Fixing asset paths with absolute URLs...');
fixPaths('./out');

// Write optimized .htaccess
fs.writeFileSync('./out/.htaccess', htaccessContent);
console.log('Updated .htaccess file with domain-specific configuration');

console.log('Domain-specific path fixing complete!');
console.log(`All assets now point to: ${DOMAIN_PATH}`);
