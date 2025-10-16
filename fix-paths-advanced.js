const fs = require('fs');
const path = require('path');

function fixPaths(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      fixPaths(filePath);
    } else if (file.endsWith('.html')) {
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Fix all asset paths to be relative
      content = content.replace(/href="\/_next\//g, 'href="./_next/');
      content = content.replace(/src="\/_next\//g, 'src="./_next/');
      content = content.replace(/href="\/images\//g, 'href="./images/');
      content = content.replace(/src="\/images\//g, 'src="./images/');
      content = content.replace(/href="\/media\//g, 'href="./media/');
      content = content.replace(/src="\/media\//g, 'src="./media/');
      content = content.replace(/href="\/sidebar-icons\//g, 'href="./sidebar-icons/');
      content = content.replace(/src="\/sidebar-icons\//g, 'src="./sidebar-icons/');
      
      // Fix any remaining absolute paths
      content = content.replace(/href="\/(?!http)/g, 'href="./');
      content = content.replace(/src="\/(?!http)/g, 'src="./');
      
      // Fix background-image URLs in inline styles
      content = content.replace(/background-image:\s*url\(["']?\/(?!http)/g, 'background-image: url("./');
      
      // Fix any data attributes that might contain paths
      content = content.replace(/data-[^=]*=["']\/(?!http)/g, (match) => {
        return match.replace('="/', '="./');
      });
      
      fs.writeFileSync(filePath, content);
      console.log(`Fixed paths in: ${filePath}`);
    }
  });
}

// Also create a simple .htaccess file for better compatibility
const htaccessContent = `RewriteEngine On

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Set proper MIME types
AddType text/css .css
AddType application/javascript .js
AddType image/svg+xml .svg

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
</IfModule>`;

console.log('Fixing asset paths...');
fixPaths('./out');

// Write improved .htaccess
fs.writeFileSync('./out/.htaccess', htaccessContent);
console.log('Updated .htaccess file');

console.log('Advanced path fixing complete!');
