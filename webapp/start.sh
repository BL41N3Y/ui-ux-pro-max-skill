#!/bin/bash

# UI/UX Pro Max Web App Startup Script

echo "🎨 UI/UX Pro Max Web App"
echo "========================"
echo ""

# Check if Node modules are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check Python availability
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is required but not installed."
    echo "   Please install Python 3 and try again."
    exit 1
fi

# Start the server
PORT=${PORT:-3000}
echo "🚀 Starting web app on http://localhost:$PORT"
echo "   Press Ctrl+C to stop"
echo ""

npm start
