#!/usr/bin/env python3
"""
Aura Sustainability API Server Startup Script
"""
import os
import sys
import subprocess

def start_server():
    """Start the Aura API server"""
    print("🌱 Starting Aura Sustainability API Server...")
    
    try:
        # Change to the correct directory
        backend_dir = os.path.dirname(os.path.abspath(__file__))
        os.chdir(backend_dir)
        print(f"📂 Working directory: {backend_dir}")
        
        # Start the server
        print("🚀 Launching FastAPI server on http://127.0.0.1:8000")
        print("📖 API Documentation: http://127.0.0.1:8000/docs")
        print("🔄 Press Ctrl+C to stop the server")
        print("-" * 50)
        
        subprocess.run([
            sys.executable, "-m", "uvicorn", 
            "main:app", 
            "--host", "127.0.0.1", 
            "--port", "8000", 
            "--reload"
        ])
        
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        return False
    
    return True

if __name__ == "__main__":
    start_server()
