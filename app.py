import os
import json
from flask import Flask, request, jsonify, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__, static_folder='dist')
CORS(app)

# Database Configuration
# Format: mysql+mysqlconnector://user:password@host/db_name
db_user = os.getenv('DB_USER', 'root')
db_password = os.getenv('DB_PASSWORD', '')
db_host = os.getenv('DB_HOST', 'localhost')
db_name = os.getenv('DB_NAME', 'inetsolutions_db')

app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+mysqlconnector://{db_user}:{db_password}@{db_host}/{db_name}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# --- Models ---
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    mobile = db.Column(db.String(20))
    company = db.Column(db.String(100))
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='client')
    status = db.Column(db.String(20), default='pending')
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'username': self.username,
            'email': self.email,
            'mobile': self.mobile,
            'company': self.company,
            'role': self.role,
            'status': self.status,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

class AppConfig(db.Model):
    __tablename__ = 'app_config'
    id = db.Column(db.Integer, primary_key=True)
    theme = db.Column(db.String(20), default='indigo')
    seo_enabled = db.Column(db.Boolean, default=True)
    analytics_enabled = db.Column(db.Boolean, default=True)
    security_enabled = db.Column(db.Boolean, default=True)
    image_enabled = db.Column(db.Boolean, default=True)
    prompts_enabled = db.Column(db.Boolean, default=True)
    video_enabled = db.Column(db.Boolean, default=True)

class ServicesConfig(db.Model):
    __tablename__ = 'services_config'
    id = db.Column(db.Integer, primary_key=True)
    services_json = db.Column(db.JSON)

# --- Routes ---

# 1. Authentication
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    identifier = data.get('identifier')
    password = data.get('password')

    user = User.query.filter((User.email == identifier) | (User.username == identifier)).first()

    if user and check_password_hash(user.password_hash, password):
        if user.status != 'active':
            return jsonify({'success': False, 'message': f'Account is {user.status}'}), 403
        return jsonify({'success': True, 'user': user.to_dict(), 'message': 'Login successful'})
    
    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.json
    
    if User.query.filter((User.email == data['email']) | (User.username == data['username'])).first():
        return jsonify({'success': False, 'message': 'User already exists'}), 400

    hashed_pw = generate_password_hash(data['password'])
    new_user = User(
        name=data['name'],
        username=data['username'],
        email=data['email'],
        mobile=data.get('mobile'),
        company=data.get('company'),
        password_hash=hashed_pw,
        role='client',
        status='pending'
    )
    
    try:
        db.session.add(new_user)
        db.session.commit()
        return jsonify({'success': True, 'message': 'Registration successful'}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': str(e)}), 500

# 2. User Management (Admin)
@app.route('/api/users', methods=['GET'])
def get_users():
    users = User.query.all()
    return jsonify([u.to_dict() for u in users])

@app.route('/api/users/<int:user_id>/status', methods=['PUT'])
def update_status(user_id):
    data = request.json
    user = User.query.get(user_id)
    if user:
        user.status = data.get('status')
        db.session.commit()
        return jsonify({'success': True})
    return jsonify({'success': False, 'message': 'User not found'}), 404

@app.route('/api/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    user = User.query.get(user_id)
    if user:
        db.session.delete(user)
        db.session.commit()
        return jsonify({'success': True})
    return jsonify({'success': False, 'message': 'User not found'}), 404

# 3. Configuration
@app.route('/api/config', methods=['GET'])
def get_config():
    config = AppConfig.query.get(1)
    services = ServicesConfig.query.get(1)
    
    if not config:
        # Return defaults if db is empty
        return jsonify({
            'theme': 'indigo',
            'activeTools': {'seo': True, 'analytics': True, 'security': True, 'image': True, 'prompts': True, 'video': True},
            'activeServices': {}
        })

    return jsonify({
        'theme': config.theme,
        'activeTools': {
            'seo': config.seo_enabled,
            'analytics': config.analytics_enabled,
            'security': config.security_enabled,
            'image': config.image_enabled,
            'prompts': config.prompts_enabled,
            'video': config.video_enabled
        },
        'activeServices': services.services_json if services else {}
    })

@app.route('/api/config', methods=['POST'])
def update_config():
    data = request.json
    
    # Update App Config
    config = AppConfig.query.get(1)
    if not config:
        config = AppConfig(id=1)
        db.session.add(config)
    
    if 'theme' in data: config.theme = data['theme']
    if 'activeTools' in data:
        tools = data['activeTools']
        config.seo_enabled = tools.get('seo', True)
        config.analytics_enabled = tools.get('analytics', True)
        config.security_enabled = tools.get('security', True)
        config.image_enabled = tools.get('image', True)
        config.prompts_enabled = tools.get('prompts', True)
        config.video_enabled = tools.get('video', True)

    # Update Services Config
    services_entry = ServicesConfig.query.get(1)
    if not services_entry:
        services_entry = ServicesConfig(id=1)
        db.session.add(services_entry)
    
    if 'activeServices' in data:
        services_entry.services_json = data['activeServices']

    db.session.commit()
    return jsonify({'success': True})

# --- Static File Serving (SPA Support) ---
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(app.static_folder + '/' + path):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    print("Python server running on port 5000")
    app.run(debug=True, port=5000, host='0.0.0.0')
