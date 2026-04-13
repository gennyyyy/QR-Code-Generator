# QR Code Generator

A simple web-based QR Code Generator that allows users to create custom QR codes from text or URLs. The project features a Flask backend for local development and is configured for seamless deployment on Vercel using Python serverless functions.

## Features

- **Custom QR Generation:** Generate QR codes from any text or URL input.
- **Styling:** Unique pink-on-black color scheme for the generated QR codes.
- **Downloadable:** Options to download the generated QR code.
- **Dual Mode:** 
    - **Local Development:** Uses a standard Flask server (`qr_generator.py`).
    - **Cloud Ready:** Optimized for Vercel deployment via `api/generate.py` and `vercel.json`.

## Project Structure

```text
qr_code_generator/
├── api/
│   └── generate.py      # Vercel serverless function (Python)
├── index.html           # Frontend HTML
├── qr_generator.py      # Local Flask backend
├── requirements.txt     # Python dependencies
├── script.js            # Frontend logic
├── style.css            # Frontend styling
├── vercel.json          # Vercel deployment configuration
└── deployment.md        # Detailed deployment instructions
```

## Tech Stack

- **Backend:** Python, Flask, `qrcode` library, `Pillow` (PIL).
- **Frontend:** HTML5, CSS3, Vanilla JavaScript.
- **Deployment:** Vercel (Serverless Functions).

## Getting Started

### Prerequisites

- Python 3.8+
- pip (Python package manager)

### Local Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd qr_code_generator
   ```

2. **Set up a virtual environment (optional but recommended):**
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application:**
   ```bash
   python qr_generator.py
   ```
   The application will be available at `http://127.0.0.1:5000`.

## Deployment

This project is pre-configured for **Vercel**. To deploy:

1. Install the Vercel CLI: `npm install -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts to complete the deployment.

For more detailed deployment options and troubleshooting, see [deployment.md](./deployment.md).

## Usage

1. Open the application in your browser.
2. Enter the content (URL or text) you want to encode.
3. Click "Generate QR".
4. View the generated QR code and use the download button to save it.

## License

[MIT License](LICENSE) (or specify your license)
