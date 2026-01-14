from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import qrcode
import io
import base64
from pathlib import Path

app = Flask(__name__, static_url_path='', static_folder='.')
CORS(app)  # Enable CORS for frontend communication

@app.route('/')
def index():
    return send_file('index.html')

@app.route('/api/generate', methods=['POST'])
def generate_qr():
    data = request.json
    content = data.get('content', '').strip()
    
    if not content:
        return jsonify({"error": "Content is required"}), 400

    # Generate QR Code
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(content)
    qr.make(fit=True)

    # Styling: Pink fill on Black background as per original script
    img = qr.make_image(fill_color="pink", back_color="black")
    
    # Save to a byte buffer
    buf = io.BytesIO()
    img.save(buf, format='PNG')
    byte_im = buf.getvalue()
    
    # Return as base64 for easy frontend rendering
    base64_img = base64.b64encode(byte_im).decode('utf-8')
    
    return jsonify({
        "image": f"data:image/png;base64,{base64_img}",
        "success": True
    })

if __name__ == '__main__':
    print("QR Generator Backend running on http://127.0.0.1:5000")
    app.run(debug=True, port=5000)

# test
