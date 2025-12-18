import os
import webbrowser
import time
import threading
from http.server import HTTPServer, SimpleHTTPRequestHandler

def start_server():
    """Jalankan HTTP server"""
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    server = HTTPServer(('localhost', 8000), SimpleHTTPRequestHandler)
    print("🚀 HTTP Server running on http://localhost:8000")
    server.serve_forever()

def main():
    print("=" * 50)
    print("       TINY THINKER - AUTO LAUNCHER")
    print("=" * 50)
    print()
    
    # Jalankan server di thread terpisah
    server_thread = threading.Thread(target=start_server)
    server_thread.daemon = True
    server_thread.start()
    
    # Tunggu sebentar untuk server start
    time.sleep(2)
    
    # Buka browser
    print("🌐 Opening browser...")
    webbrowser.open('http://localhost:8000')
    
    print()
    print("✅ Ready! Your app is running at: http://localhost:8000")
    print("⏹️  Press Ctrl+C to stop the server")
    print()
    
    try:
        # Biarkan server tetap running
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n🛑 Server stopped.")

if __name__ == "__main__":
    main()