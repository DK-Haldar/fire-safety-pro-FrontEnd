#!/bin/bash
echo "🔥 Fire Safety App - Running on Android USB"
echo "============================================"

# Forward ports
echo "📱 Forwarding ports..."
adb reverse tcp:8081 tcp:8081
adb reverse tcp:19000 tcp:19000
adb reverse tcp:19001 tcp:19001

echo "✅ Ports forwarded"

# Start Expo
echo "🚀 Starting Expo..."
cd ~/fire-safety-app/frontend
npx expo start --localhost
