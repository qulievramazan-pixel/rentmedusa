"""
RENT MEDUSA - PYTHON BACKEND
Flask backend for email notifications and API endpoints
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mail import Mail, Message
from datetime import datetime
import json
import os

app = Flask(__name__)
CORS(app)

# Email Configuration
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = os.environ.get('EMAIL_USER', 'your-email@gmail.com')
app.config['MAIL_PASSWORD'] = os.environ.get('EMAIL_PASS', 'your-app-password')
app.config['MAIL_DEFAULT_SENDER'] = 'Rent Medusa <qulievramazan@gmail.com>'

mail = Mail(app)

# Data storage (in production, use a database)
DATA_FILE = 'rentmedusa_data.json'

def load_data():
    """Load data from JSON file"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {
        'products': [],
        'bookings': [],
        'users': [],
        'messages': [],
        'chats': []
    }

def save_data(data):
    """Save data to JSON file"""
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# ============ API ENDPOINTS ============

@app.route('/')
def home():
    return jsonify({
        'message': 'Rent Medusa API',
        'version': '1.0',
        'status': 'active'
    })

# Products
@app.route('/api/products', methods=['GET'])
def get_products():
    """Get all products"""
    data = load_data()
    return jsonify(data['products'])

@app.route('/api/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get single product"""
    data = load_data()
    product = next((p for p in data['products'] if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    return jsonify({'error': 'Product not found'}), 404

@app.route('/api/products', methods=['POST'])
def create_product():
    """Create new product (admin only)"""
    data = load_data()
    new_product = request.json
    new_product['id'] = len(data['products']) + 1
    data['products'].append(new_product)
    save_data(data)
    return jsonify(new_product), 201

@app.route('/api/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update product (admin only)"""
    data = load_data()
    product = next((p for p in data['products'] if p['id'] == product_id), None)
    if product:
        product.update(request.json)
        save_data(data)
        return jsonify(product)
    return jsonify({'error': 'Product not found'}), 404

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete product (admin only)"""
    data = load_data()
    data['products'] = [p for p in data['products'] if p['id'] != product_id]
    save_data(data)
    return jsonify({'message': 'Product deleted'}), 200

# Bookings
@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    """Get all bookings"""
    data = load_data()
    return jsonify(data['bookings'])

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    """Create new booking"""
    data = load_data()
    booking = request.json
    booking['id'] = len(data['bookings']) + 1
    booking['createdAt'] = datetime.now().isoformat()
    booking['status'] = 'Yeni'
    
    data['bookings'].append(booking)
    save_data(data)
    
    # Send confirmation email
    try:
        send_booking_email(booking)
    except Exception as e:
        print(f"Email error: {e}")
    
    return jsonify(booking), 201

@app.route('/api/bookings/<int:booking_id>/status', methods=['PUT'])
def update_booking_status(booking_id):
    """Update booking status (admin only)"""
    data = load_data()
    booking = next((b for b in data['bookings'] if b['id'] == booking_id), None)
    if booking:
        booking['status'] = request.json.get('status')
        save_data(data)
        
        # Send status update email
        try:
            send_status_update_email(booking)
        except Exception as e:
            print(f"Email error: {e}")
        
        return jsonify(booking)
    return jsonify({'error': 'Booking not found'}), 404

# Users
@app.route('/api/users/register', methods=['POST'])
def register_user():
    """Register new user"""
    data = load_data()
    user = request.json
    
    # Check if email exists
    if any(u['email'] == user['email'] for u in data['users']):
        return jsonify({'error': 'Email already registered'}), 400
    
    user['id'] = len(data['users']) + 1
    user['registeredAt'] = datetime.now().isoformat()
    data['users'].append(user)
    save_data(data)
    
    return jsonify(user), 201

@app.route('/api/users/login', methods=['POST'])
def login_user():
    """User login"""
    data = load_data()
    credentials = request.json
    user = next((u for u in data['users'] 
                 if u['email'] == credentials['email'] 
                 and u['password'] == credentials['password']), None)
    
    if user:
        return jsonify({
            'id': user['id'],
            'name': user['name'],
            'email': user['email']
        })
    return jsonify({'error': 'Invalid credentials'}), 401

# Contact Messages
@app.route('/api/contact', methods=['POST'])
def submit_contact():
    """Submit contact form"""
    data = load_data()
    message = request.json
    message['id'] = len(data['messages']) + 1
    message['timestamp'] = datetime.now().isoformat()
    message['read'] = False
    
    data['messages'].append(message)
    save_data(data)
    
    # Send email notification
    try:
        send_contact_email(message)
    except Exception as e:
        print(f"Email error: {e}")
    
    return jsonify(message), 201

# Chat
@app.route('/api/chat', methods=['POST'])
def save_chat():
    """Save chat message"""
    data = load_data()
    chat = request.json
    chat['id'] = len(data['chats']) + 1
    chat['timestamp'] = datetime.now().isoformat()
    
    data['chats'].append(chat)
    save_data(data)
    
    return jsonify(chat), 201

@app.route('/api/chat', methods=['GET'])
def get_chats():
    """Get all chats (admin only)"""
    data = load_data()
    return jsonify(data['chats'])

# ============ EMAIL FUNCTIONS ============

def send_booking_email(booking):
    """Send booking confirmation email"""
    msg = Message(
        subject=f'Rezervasiya Təsdiqi - {booking["bookingNumber"]}',
        recipients=[booking['customerEmail'], 'qulievramazan@gmail.com'],
        html=f"""
        <html>
        <body style="font-family: Arial, sans-serif; background-color: #0a0a0a; color: #ffffff; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #1a1a1a; padding: 30px; border-radius: 10px;">
                <h1 style="color: #d4af37; text-align: center;">Rent Medusa</h1>
                <h2 style="color: #d4af37;">Rezervasiya Təsdiqi</h2>
                <p>Hörmətli {booking['customerName']},</p>
                <p>Rezervasiyanız qəbul edildi!</p>
                
                <div style="background-color: #2a2a2a; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #d4af37;">Rezervasiya Məlumatları:</h3>
                    <p><strong>Rezervasiya Nömrəsi:</strong> {booking['bookingNumber']}</p>
                    <p><strong>Məhsul:</strong> {booking['productName']}</p>
                    <p><strong>Başlama Tarixi:</strong> {booking['startDate']}</p>
                    <p><strong>Bitmə Tarixi:</strong> {booking['endDate']}</p>
                    <p><strong>Ölçü:</strong> {booking.get('size', 'M')}</p>
                    <p><strong>Məbləğ:</strong> {booking.get('totalAmount', 0)} AZN</p>
                </div>
                
                <p>Qısa müddət ərzində sizinlə əlaqə saxlanacaq.</p>
                <p style="color: #b8b8b8; font-size: 14px;">Təşəkkürlər,<br>Rent Medusa Komandası</p>
            </div>
        </body>
        </html>
        """
    )
    mail.send(msg)

def send_status_update_email(booking):
    """Send booking status update email"""
    msg = Message(
        subject=f'Status Yeniləməsi - {booking["bookingNumber"]}',
        recipients=[booking['customerEmail']],
        html=f"""
        <html>
        <body style="font-family: Arial, sans-serif; background-color: #0a0a0a; color: #ffffff; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #1a1a1a; padding: 30px; border-radius: 10px;">
                <h1 style="color: #d4af37; text-align: center;">Rent Medusa</h1>
                <h2 style="color: #d4af37;">Status Yeniləməsi</h2>
                <p>Hörmətli {booking['customerName']},</p>
                <p>Rezervasiyanızın statusu yeniləndi:</p>
                
                <div style="background-color: #2a2a2a; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p><strong>Rezervasiya Nömrəsi:</strong> {booking['bookingNumber']}</p>
                    <p><strong>Yeni Status:</strong> <span style="color: #d4af37;">{booking['status']}</span></p>
                </div>
                
                <p>Suallarınız üçün bizimlə əlaqə saxlaya bilərsiniz.</p>
                <p style="color: #b8b8b8; font-size: 14px;">Təşəkkürlər,<br>Rent Medusa Komandası</p>
            </div>
        </body>
        </html>
        """
    )
    mail.send(msg)

def send_contact_email(message):
    """Send contact form notification email"""
    msg = Message(
        subject=f'Yeni Mesaj: {message["subject"]}',
        recipients=['qulievramazan@gmail.com'],
        html=f"""
        <html>
        <body style="font-family: Arial, sans-serif; background-color: #0a0a0a; color: #ffffff; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #1a1a1a; padding: 30px; border-radius: 10px;">
                <h1 style="color: #d4af37; text-align: center;">Rent Medusa</h1>
                <h2 style="color: #d4af37;">Yeni Əlaqə Mesajı</h2>
                
                <div style="background-color: #2a2a2a; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p><strong>Ad:</strong> {message['name']}</p>
                    <p><strong>Email:</strong> {message['email']}</p>
                    <p><strong>Telefon:</strong> {message.get('phone', '-')}</p>
                    <p><strong>Mövzu:</strong> {message['subject']}</p>
                    <hr style="border-color: #333;">
                    <p><strong>Mesaj:</strong></p>
                    <p>{message['message']}</p>
                </div>
            </div>
        </body>
        </html>
        """
    )
    mail.send(msg)

# ============ ADMIN AUTHENTICATION ============

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    """Admin login"""
    credentials = request.json
    if credentials.get('username') == 'admin' and credentials.get('password') == '1234':
        return jsonify({'success': True, 'message': 'Login successful'})
    return jsonify({'error': 'Invalid credentials'}), 401

# ============ ERROR HANDLERS ============

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Not found'}), 404

@app.errorhandler(500)
def server_error(error):
    return jsonify({'error': 'Server error'}), 500

# ============ RUN SERVER ============

if __name__ == '__main__':
    print("=" * 50)
    print("RENT MEDUSA BACKEND SERVER")
    print("=" * 50)
    print("Server başladı: http://localhost:5000")
    print("Admin: username=admin, password=1234")
    print("=" * 50)
    app.run(debug=True, host='0.0.0.0', port=5000)
