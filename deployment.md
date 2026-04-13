# QR Code Generator - Vercel Deployment Guide

This guide explains how to deploy the QR Code Generator web application to Vercel.

## Prerequisites

- A Vercel account (sign up at [vercel.com](https://vercel.com))
- Git repository with your project
- Vercel CLI (optional, for local testing)

## Project Structure

Before deployment, ensure your project has the following structure:

```
qr_code_generator/
├── index.html
├── style.css
├── script.js
├── requirements.txt
├── vercel.json
└── api/
    └── generate.py
```

## Deployment Steps

### 1. Prepare the Project

#### Create requirements.txt
```txt
Flask==2.3.3
flask-cors==4.0.0
qrcode[pil]==7.4.2
Pillow==10.0.1
```

#### Create vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/generate.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/generate.py"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

#### Create api/generate.py
```python
import qrcode
import io
import base64
from http.server import BaseHTTPRequestHandler
import json

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            # Read request body
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data.decode('utf-8'))
            
            content = data.get('content', '').strip()
            
            if not content:
                self.send_response(400)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"error": "Content is required"}).encode())
                return

            # Generate QR Code
            qr = qrcode.QRCode(
                version=1,
                error_correction=qrcode.constants.ERROR_CORRECT_L,
                box_size=10,
                border=4,
            )
            qr.add_data(content)
            qr.make(fit=True)

            # Styling: Pink fill on Black background
            img = qr.make_image(fill_color="pink", back_color="black")
            
            # Save to a byte buffer
            buf = io.BytesIO()
            img.save(buf, format='PNG')
            byte_im = buf.getvalue()
            
            # Return as base64
            base64_img = base64.b64encode(byte_im).decode('utf-8')
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.end_headers()
            self.wfile.write(json.dumps({
                "image": f"data:image/png;base64,{base64_img}",
                "success": True
            }).encode())
            
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"error": str(e)}).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
```

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts to configure your project.

#### Option B: Using Git Integration

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. Connect your repository to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Vercel will automatically detect the configuration

3. Configure build settings if needed:
   - Framework Preset: Other
   - Root Directory: (leave empty)
   - Build Command: (leave empty)
   - Output Directory: (leave empty)

### 3. Environment Variables (Optional)

If you need environment variables, you can set them in the Vercel dashboard:
- Go to your project settings
- Navigate to "Environment Variables"
- Add any required variables

### 4. Custom Domain (Optional)

To use a custom domain:
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Testing the Deployment

After deployment, test your application:

1. Visit the deployed URL
2. Enter text or a URL in the input field
3. Click "Generate QR"
4. Verify the QR code is generated and displayed
5. Test the download functionality

## Troubleshooting

### Common Issues

1. **Module not found errors**: Ensure all dependencies are listed in `requirements.txt`

2. **CORS errors**: The serverless function includes CORS headers, but if issues persist, check the browser console

3. **QR code not generating**: Check the Vercel function logs for Python errors

4. **Static files not loading**: Ensure the file paths in `index.html` are correct

### Checking Logs

To check deployment logs:
1. Go to your project in Vercel dashboard
2. Click on the "Functions" tab
3. Select the `generate` function
4. View the logs

## Local Development

To test locally before deploying:

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Run the Flask app:
   ```bash
   python qr_generator.py
   ```

3. Open http://127.0.0.1:5000 in your browser

## Performance Optimization

- Vercel functions have a cold start time. For better performance, consider keeping functions warm with periodic requests
- The QR code generation is lightweight and should perform well on Vercel's infrastructure

## Security Considerations

- The current implementation accepts any input for QR code generation
- Consider adding input validation and rate limiting for production use
- Be aware that QR codes can contain malicious content

## Support

For Vercel-specific issues, check the [Vercel documentation](https://vercel.com/docs).

For issues with the QR code generation, refer to the [qrcode library documentation](https://pypi.org/project/qrcode/).