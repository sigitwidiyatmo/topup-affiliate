from flask import Flask, render_template, request, jsonify
from datetime import datetime
import sqlite3
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'topup-murah-secret-key-2026')

# Database setup
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'affiliate.db')

def get_db():
    """Get database connection"""
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    return db

def init_db():
    """Initialize database tables"""
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    db = get_db()
    db.execute('''
        CREATE TABLE IF NOT EXISTS clicks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            game TEXT NOT NULL,
            item_name TEXT,
            platform TEXT NOT NULL,
            price TEXT,
            user_id TEXT,
            zone_id TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            ip_address TEXT
        )
    ''')
    db.execute('''
        CREATE TABLE IF NOT EXISTS conversions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            click_id INTEGER,
            status TEXT DEFAULT 'pending',
            commission_earned REAL DEFAULT 0,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (click_id) REFERENCES clicks(id)
        )
    ''')
    db.commit()
    db.close()

@app.route('/')
def index():
    """Main page"""
    return render_template('index.html')

@app.route('/api/track-click', methods=['POST'])
def track_click():
    """Track affiliate click"""
    try:
        data = request.json
        
        # Get client IP
        ip_address = request.headers.get('X-Forwarded-For', request.remote_addr)
        
        # Map game key to name
        game_names = {
            'mobile-legends': 'Mobile Legends',
            'free-fire': 'Free Fire',
            'genshin-impact': 'Genshin Impact',
            'pubg-mobile': 'PUBG Mobile',
            'valorant': 'Valorant',
            'honor-of-kings': 'Honor of Kings',
            'cod-mobile': 'Call of Duty Mobile',
            'lol-wild-rift': 'Wild Rift',
            'steam': 'Steam Wallet',
            'unipin': 'UniPin Voucher'
        }
        
        # Map platform index to name
        platforms = ['UniPin', 'Codashop', 'BangJeFF']
        
        db = get_db()
        cursor = db.cursor()
        
        cursor.execute('''
            INSERT INTO clicks 
            (game, item_name, platform, price, user_id, zone_id, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            game_names.get(data.get('game'), data.get('game', 'unknown')),
            data.get('item_name', ''),
            platforms[data.get('platform', 0)] if isinstance(data.get('platform'), int) else data.get('platform', 'unknown'),
            data.get('price', ''),
            data.get('user_id', ''),
            data.get('zone_id', ''),
            ip_address
        ))
        
        click_id = cursor.lastrowid
        
        # Create conversion record
        cursor.execute('''
            INSERT INTO conversions (click_id) VALUES (?)
        ''', (click_id,))
        
        db.commit()
        db.close()
        
        return jsonify({
            'status': 'success',
            'click_id': click_id,
            'message': 'Click tracked successfully'
        })
        
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500

@app.route('/admin')
def admin():
    """Admin dashboard"""
    db = get_db()
    
    # Get total clicks
    total_clicks = db.execute('SELECT COUNT(*) as count FROM clicks').fetchone()['count']
    
    # Get clicks by game
    clicks_by_game = db.execute('''
        SELECT game, COUNT(*) as count 
        FROM clicks 
        GROUP BY game 
        ORDER BY count DESC
    ''').fetchall()
    
    # Get clicks by platform
    clicks_by_platform = db.execute('''
        SELECT platform, COUNT(*) as count 
        FROM clicks 
        GROUP BY platform 
        ORDER BY count DESC
    ''').fetchall()
    
    # Recent clicks
    recent_clicks = db.execute('''
        SELECT * FROM clicks 
        ORDER BY timestamp DESC 
        LIMIT 20
    ''').fetchall()
    
    db.close()
    
    return render_template('admin.html', 
                         total_clicks=total_clicks,
                         clicks_by_game=clicks_by_game,
                         clicks_by_platform=clicks_by_platform,
                         recent_clicks=recent_clicks)

@app.route('/admin/clicks')
def admin_clicks():
    """View all clicks"""
    page = request.args.get('page', 1, type=int)
    per_page = 50
    
    db = get_db()
    
    # Get total count
    total = db.execute('SELECT COUNT(*) as count FROM clicks').fetchone()['count']
    
    # Get paginated results
    offset = (page - 1) * per_page
    clicks = db.execute('''
        SELECT * FROM clicks 
        ORDER BY timestamp DESC 
        LIMIT ? OFFSET ?
    ''', (per_page, offset)).fetchall()
    
    db.close()
    
    total_pages = (total + per_page - 1) // per_page
    
    return render_template('admin_clicks.html', 
                         clicks=clicks,
                         page=page,
                         total_pages=total_pages,
                         total=total)

if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=5000, debug=True)
