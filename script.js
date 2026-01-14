document.addEventListener('DOMContentLoaded', () => {
    const contentInput = document.getElementById('content');
    const filenameInput = document.getElementById('filename');
    const generateBtn = document.getElementById('generateBtn');
    const qrResult = document.getElementById('qrResult');
    const qrImage = document.getElementById('qrImage');
    const downloadBtn = document.getElementById('downloadBtn');
    const loader = document.getElementById('loader');

    let currentQrBase64 = null;

    generateBtn.addEventListener('click', async () => {
        const content = contentInput.value.trim();
        const filename = filenameInput.value.trim() || 'qr_code';

        if (!content) {
            alert('Please enter some text or a URL!');
            return;
        }

        // Show loader, hide result
        loader.classList.remove('hidden');
        qrResult.classList.add('hidden');
        generateBtn.disabled = true;

        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ content: content })
            });

            const data = await response.json();

            if (data.success) {
                qrImage.src = data.image;
                currentQrBase64 = data.image;

                // Slight delay for smooth transitions
                setTimeout(() => {
                    loader.classList.add('hidden');
                    qrResult.classList.remove('hidden');
                    generateBtn.disabled = false;
                }, 600);
            } else {
                throw new Error(data.error || 'Failed to generate QR');
            }
        } catch (error) {
            console.error('Error generating QR:', error);
            alert('Something went wrong. Is the Python backend running?');
            loader.classList.add('hidden');
            generateBtn.disabled = false;
        }
    });

    downloadBtn.addEventListener('click', () => {
        if (!currentQrBase64) return;

        const filename = filenameInput.value.trim() || 'qr_code';
        const link = document.createElement('a');
        link.href = currentQrBase64;
        link.download = `${filename}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });

    // Add some interactivity to the button
    generateBtn.addEventListener('mousemove', (e) => {
        const rect = generateBtn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        generateBtn.style.setProperty('--mouse-x', `${x}px`);
        generateBtn.style.setProperty('--mouse-y', `${y}px`);
    });
});
