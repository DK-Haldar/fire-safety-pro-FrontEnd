#!/bin/bash
cd ~/fire-safety-app/frontend

# Backup App.js
cp App.js App.js.backup

# Add SocialLogin import if not already there
if ! grep -q "import SocialLogin" App.js; then
  sed -i '' '/import.*from/a\
import SocialLogin from '\''./src/components/SocialLogin'\'';
' App.js
fi
