#!/usr/bin/env python3
"""
RENT MEDUSA - Quick Start Server
Simple HTTP server for frontend testing
"""

import http.server
import socketserver
import webbrowser
from pathlib import Path

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Expires', '0')
        super().end_headers()

def main():
    print("=" * 60)
    print("🌟 RENT MEDUSA - Lüks Qadın Geyimi Kirayə Platforması 🌟")
    print("=" * 60)
    print(f"\n✅ Server başladı: http://localhost:{PORT}")
    print(f"✅ Ana səhifə: http://localhost:{PORT}/index.html")
    print(f"✅ Admin panel: http://localhost:{PORT}/admin-login.html")
    print(f"\n🔐 Admin credentials: username=admin, password=1234")
    print("\n💡 Server dayandırmaq üçün: Ctrl+C\n")
    print("=" * 60)
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        try:
            # Open browser automatically
            webbrowser.open(f'http://localhost:{PORT}/index.html')
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server dayandırıldı. Təşəkkürlər!")

if __name__ == "__main__":
    main()
