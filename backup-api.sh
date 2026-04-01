#!/bin/bash

# Create backup with timestamp
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
mkdir -p backups

# Backup current API file
if [ -f "src/services/api.js" ]; then
    cp src/services/api.js "backups/api.js.${TIMESTAMP}.backup"
    echo "✅ Backup created: backups/api.js.${TIMESTAMP}.backup"
    
    # Show the backup file
    ls -lh "backups/api.js.${TIMESTAMP}.backup"
else
    echo "❌ Error: src/services/api.js not found!"
    exit 1
fi

# Optional: Create symlink to latest backup
ln -sf "api.js.${TIMESTAMP}.backup" backups/api.js.latest.backup
echo "✅ Latest backup link: backups/api.js.latest.backup"

echo ""
echo "Backup completed successfully!"
