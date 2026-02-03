from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# MongoDB Configuration
MONGO_URI = os.environ.get('MONGODB_URI', 'mongodb://mongodb:27017/')
DB_NAME = 'kendaraan_db'

try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    vehicles_collection = db['vehicles']
    print("✓ Connected to MongoDB")
except Exception as e:
    print(f"✗ Error connecting to MongoDB: {e}")

# Models/Schemas
def validate_vehicle(data):
    """Validasi data kendaraan"""
    required_fields = ['merk', 'model', 'tahun', 'plat_nomor', 'jenis']
    for field in required_fields:
        if field not in data or not data[field]:
            return False, f"Field '{field}' diperlukan"
    
    if not isinstance(data['tahun'], int) or data['tahun'] < 1900 or data['tahun'] > 2100:
        return False, "Tahun harus berupa angka antara 1900-2100"
    
    return True, "Valid"

# Routes
@app.route('/')
def home():
    return jsonify({
        'message': 'API Informasi Kendaraan',
        'version': '1.0.0',
        'endpoints': {
            'GET': ['/api/kendaraan', '/api/kendaraan/<id>'],
            'POST': ['/api/kendaraan'],
            'PUT': ['/api/kendaraan/<id>'],
            'DELETE': ['/api/kendaraan/<id>']
        }
    })

@app.route('/api/kendaraan', methods=['GET'])
def get_vehicles():
    """Ambil semua kendaraan"""
    try:
        vehicles = list(vehicles_collection.find())
        for vehicle in vehicles:
            vehicle['_id'] = str(vehicle['_id'])
        return jsonify({
            'success': True,
            'data': vehicles,
            'count': len(vehicles)
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/kendaraan/<vehicle_id>', methods=['GET'])
def get_vehicle(vehicle_id):
    """Ambil detail kendaraan berdasarkan ID"""
    try:
        if not ObjectId.is_valid(vehicle_id):
            return jsonify({'success': False, 'error': 'ID tidak valid'}), 400
        
        vehicle = vehicles_collection.find_one({'_id': ObjectId(vehicle_id)})
        if not vehicle:
            return jsonify({'success': False, 'error': 'Kendaraan tidak ditemukan'}), 404
        
        vehicle['_id'] = str(vehicle['_id'])
        return jsonify({'success': True, 'data': vehicle}), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/kendaraan', methods=['POST'])
def create_vehicle():
    """Buat kendaraan baru"""
    try:
        data = request.get_json()
        
        is_valid, message = validate_vehicle(data)
        if not is_valid:
            return jsonify({'success': False, 'error': message}), 400
        
        # Tambah timestamp
        data['created_at'] = datetime.now().isoformat()
        data['updated_at'] = datetime.now().isoformat()
        
        result = vehicles_collection.insert_one(data)
        
        return jsonify({
            'success': True,
            'message': 'Kendaraan berhasil ditambahkan',
            'id': str(result.inserted_id)
        }), 201
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/kendaraan/<vehicle_id>', methods=['PUT'])
def update_vehicle(vehicle_id):
    """Update kendaraan"""
    try:
        if not ObjectId.is_valid(vehicle_id):
            return jsonify({'success': False, 'error': 'ID tidak valid'}), 400
        
        data = request.get_json()
        
        if not data:
            return jsonify({'success': False, 'error': 'Data tidak boleh kosong'}), 400
        
        # Validasi jika ada field yang wajib
        if any(field in data for field in ['merk', 'model', 'tahun', 'plat_nomor', 'jenis']):
            # Ambil data lama untuk validasi
            old_vehicle = vehicles_collection.find_one({'_id': ObjectId(vehicle_id)})
            if old_vehicle:
                for key, value in old_vehicle.items():
                    if key not in data and key != '_id':
                        data[key] = value
                
                is_valid, message = validate_vehicle(data)
                if not is_valid:
                    return jsonify({'success': False, 'error': message}), 400
        
        data['updated_at'] = datetime.now().isoformat()
        
        result = vehicles_collection.update_one(
            {'_id': ObjectId(vehicle_id)},
            {'$set': data}
        )
        
        if result.matched_count == 0:
            return jsonify({'success': False, 'error': 'Kendaraan tidak ditemukan'}), 404
        
        return jsonify({
            'success': True,
            'message': 'Kendaraan berhasil diperbarui'
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/kendaraan/<vehicle_id>', methods=['DELETE'])
def delete_vehicle(vehicle_id):
    """Hapus kendaraan"""
    try:
        if not ObjectId.is_valid(vehicle_id):
            return jsonify({'success': False, 'error': 'ID tidak valid'}), 400
        
        result = vehicles_collection.delete_one({'_id': ObjectId(vehicle_id)})
        
        if result.deleted_count == 0:
            return jsonify({'success': False, 'error': 'Kendaraan tidak ditemukan'}), 404
        
        return jsonify({
            'success': True,
            'message': 'Kendaraan berhasil dihapus'
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/kendaraan/jenis/<jenis>', methods=['GET'])
def get_vehicles_by_jenis(jenis):
    """Cari kendaraan berdasarkan jenis"""
    try:
        vehicles = list(vehicles_collection.find({'jenis': jenis}))
        for vehicle in vehicles:
            vehicle['_id'] = str(vehicle['_id'])
        
        return jsonify({
            'success': True,
            'data': vehicles,
            'count': len(vehicles)
        }), 200
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint tidak ditemukan'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'success': False, 'error': 'Server error'}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
