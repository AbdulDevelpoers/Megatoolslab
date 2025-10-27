// Theme Management
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Initialize theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        enableDarkTheme();
    } else {
        enableLightTheme();
    }
}

function enableDarkTheme() {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fas fa-sun';
    localStorage.setItem('theme', 'dark');
}

function enableLightTheme() {
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.className = 'fas fa-moon';
    localStorage.setItem('theme', 'light');
}

themeToggle.addEventListener('click', () => {
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        enableLightTheme();
    } else {
        enableDarkTheme();
    }
});

// Tool Modals
const modal = document.getElementById('toolModal');
const closeModal = document.querySelector('.close-modal');

function openTool(toolName) {
    const modalBody = document.getElementById('modalBody');
    
    const toolContents = {
        youtube: `
            <h2>🎥 YouTube Video Downloader</h2>
            <div class="tool-interface">
                <input type="text" id="youtubeUrl" placeholder="https://www.youtube.com/watch?v=..." class="url-input">
                
                <div class="quality-options">
                    <h4>🎬 Video Quality:</h4>
                    <div class="quality-grid">
                        <label class="quality-option">
                            <input type="radio" name="quality" value="1080" checked>
                            <span class="quality-label">
                                <i class="fas fa-hd"></i> 1080p (Full HD)
                            </span>
                        </label>
                        <label class="quality-option">
                            <input type="radio" name="quality" value="720">
                            <span class="quality-label">
                                <i class="fas fa-tv"></i> 720p (HD)
                            </span>
                        </label>
                        <label class="quality-option">
                            <input type="radio" name="quality" value="480">
                            <span class="quality-label">
                                <i class="fas fa-video"></i> 480p (SD)
                            </span>
                        </label>
                        <label class="quality-option">
                            <input type="radio" name="quality" value="360">
                            <span class="quality-label">
                                <i class="fas fa-mobile"></i> 360p (Mobile)
                            </span>
                        </label>
                    </div>
                    
                    <h4>🎵 Audio Only:</h4>
                    <div class="quality-grid">
                        <label class="quality-option">
                            <input type="radio" name="quality" value="mp3">
                            <span class="quality-label">
                                <i class="fas fa-music"></i> MP3 (High Quality)
                            </span>
                        </label>
                        <label class="quality-option">
                            <input type="radio" name="quality" value="m4a">
                            <span class="quality-label">
                                <i class="fas fa-headphones"></i> M4A (Normal)
                            </span>
                        </label>
                    </div>
                </div>
                
                <button onclick="processYouTubeDownload()" class="tool-btn">
                    <i class="fas fa-download"></i> Download Now
                </button>
                
                <div class="tool-loading" id="youtubeLoading">
                    <div class="tool-spinner"></div>
                    <p>Processing your request...</p>
                </div>
                
                <div class="tool-success" id="youtubeSuccess">
                    <i class="fas fa-check-circle"></i> Download ready!
                </div>
                
                <div class="download-info">
                    <p><i class="fas fa-info-circle"></i> Select your preferred quality and click download</p>
                </div>
            </div>
        `,
        instagram: `
            <h2>📷 Instagram Video Downloader</h2>
            <div class="tool-interface">
                <input type="text" id="instagramUrl" placeholder="https://www.instagram.com/p/..." class="url-input">
                <button onclick="processInstagramDownload()" class="tool-btn">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        `,
        pinterest: `
            <h2>📌 Pinterest Downloader</h2>
            <div class="tool-interface">
                <input type="text" id="pinterestUrl" placeholder="https://www.pinterest.com/pin/..." class="url-input">
                <button onclick="processPinterestDownload()" class="tool-btn">
                    <i class="fas fa-download"></i> Download
                </button>
            </div>
        `,
        'pdf-reducer': `
            <h2>📄 PDF Size Reducer</h2>
            <div class="tool-interface">
                <input type="file" id="pdfFile" accept=".pdf" class="file-input">
                <button onclick="reducePDFSize()" class="tool-btn">
                    <i class="fas fa-compress"></i> Compress PDF
                </button>
            </div>
        `,
        'photos-pdf': `
            <h2>🖼️ Photos to PDF Converter</h2>
            <div class="tool-interface">
                <input type="file" id="imageFiles" accept="image/*" multiple class="file-input">
                <button onclick="convertToPDF()" class="tool-btn">
                    <i class="fas fa-file-pdf"></i> Convert to PDF
                </button>
            </div>
        `,
        'image-enhancer': `
            <h2>✨ Image Quality Enhancer</h2>
            <div class="tool-interface">
                <input type="file" id="enhanceImage" accept="image/*" class="file-input">
                <button onclick="enhanceImage()" class="tool-btn">
                    <i class="fas fa-magic"></i> Enhance Image
                </button>
            </div>
        `,
        'image-reducer': `
            <h2>🖼️ Image Size Reducer</h2>
            <div class="tool-interface">
                <input type="file" id="compressImage" accept="image/*" class="file-input">
                <button onclick="compressImage()" class="tool-btn">
                    <i class="fas fa-compress-alt"></i> Compress Image
                </button>
            </div>
        `
    };

    modalBody.innerHTML = toolContents[toolName] || '<h2>🛠️ Tool Coming Soon</h2>';
    modal.style.display = 'block';
    
    // Auto-focus on input when modal opens
    setTimeout(() => {
        const input = modalBody.querySelector('input');
        if (input) input.focus();
    }, 300);
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// API Base URL
const API_BASE = window.location.origin;

// Updated YouTube download function with backend integration
async function processYouTubeDownload() {
    const url = document.getElementById('youtubeUrl').value;
    const loading = document.getElementById('youtubeLoading');
    const success = document.getElementById('youtubeSuccess');
    
    if (!url) {
        showAlert('Please enter a YouTube URL', 'error');
        return;
    }
    
    if (!isValidYouTubeUrl(url)) {
        showAlert('Please enter a valid YouTube URL', 'error');
        return;
    }
    
    // Get selected quality
    const selectedQuality = document.querySelector('input[name="quality"]:checked').value;
    const qualityLabels = {
        '1080': '1080p Full HD',
        '720': '720p HD', 
        '480': '480p SD',
        '360': '360p Mobile',
        'mp3': 'MP3 Audio',
        'm4a': 'M4A Audio'
    };
    
    try {
        // Show loading
        if (loading) loading.style.display = 'block';
        
        // First get video info
        const infoResponse = await fetch(`${API_BASE}/api/youtube/info?url=${encodeURIComponent(url)}`);
        const videoInfo = await infoResponse.json();
        
        if (!infoResponse.ok) {
            throw new Error(videoInfo.error || 'Failed to get video info');
        }
        
        showAlert(`Found: ${videoInfo.title}`, 'success');
        
        // Trigger download
        const downloadUrl = `${API_BASE}/api/youtube/download?url=${encodeURIComponent(url)}&quality=${selectedQuality}`;
        
        // Create hidden link for download
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.target = '_blank';
        link.download = true;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showAlert(`Downloading in ${qualityLabels[selectedQuality]} quality!`, 'success');
        
    } catch (error) {
        console.error('Download error:', error);
        showAlert(error.message || 'Download failed', 'error');
    } finally {
        if (loading) loading.style.display = 'none';
    }
}

function isValidYouTubeUrl(url) {
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    return pattern.test(url);
}

// Updated other tool functions with backend integration
async function processInstagramDownload() {
    const url = document.getElementById('instagramUrl').value;
    if (!url) {
        showAlert('Please enter an Instagram URL', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/instagram/download?url=${encodeURIComponent(url)}`);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'Instagram download failed');
        }
        
        showAlert('Instagram download feature is in development', 'info');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

async function processPinterestDownload() {
    const url = document.getElementById('pinterestUrl').value;
    if (!url) {
        showAlert('Please enter a Pinterest URL', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/api/pinterest/download?url=${encodeURIComponent(url)}`);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'Pinterest download failed');
        }
        
        showAlert('Pinterest download feature is in development', 'info');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

async function reducePDFSize() {
    const fileInput = document.getElementById('pdfFile');
    if (!fileInput.files[0]) {
        showAlert('Please select a PDF file', 'error');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('pdf', fileInput.files[0]);
        
        const response = await fetch(`${API_BASE}/api/pdf/reduce`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('PDF compression failed');
        }
        
        // Trigger download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'compressed.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showAlert('PDF compressed successfully!', 'success');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

async function convertToPDF() {
    const fileInput = document.getElementById('imageFiles');
    if (!fileInput.files.length) {
        showAlert('Please select images', 'error');
        return;
    }
    
    try {
        const formData = new FormData();
        for (let i = 0; i < fileInput.files.length; i++) {
            formData.append('images', fileInput.files[i]);
        }
        
        const response = await fetch(`${API_BASE}/api/photos-to-pdf`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('PDF conversion failed');
        }
        
        // Trigger download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'converted.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showAlert('PDF created successfully!', 'success');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

async function enhanceImage() {
    const fileInput = document.getElementById('enhanceImage');
    if (!fileInput.files[0]) {
        showAlert('Please select an image', 'error');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('image', fileInput.files[0]);
        
        const response = await fetch(`${API_BASE}/api/image/enhance`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Image enhancement failed');
        }
        
        // Trigger download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'enhanced.jpg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showAlert('Image enhanced successfully!', 'success');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

async function compressImage() {
    const fileInput = document.getElementById('compressImage');
    if (!fileInput.files[0]) {
        showAlert('Please select an image', 'error');
        return;
    }
    
    try {
        const formData = new FormData();
        formData.append('image', fileInput.files[0]);
        
        const response = await fetch(`${API_BASE}/api/image/compress`, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Image compression failed');
        }
        
        // Trigger download
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'compressed.jpg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showAlert('Image compressed successfully!', 'success');
    } catch (error) {
        showAlert(error.message, 'error');
    }
}

// Enhanced Alert Function
function showAlert(message, type = 'info') {
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: bold;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        display: flex;
        align-items: center;
        gap: 10px;
        backdrop-filter: blur(10px);
    `;
    
    const colors = {
        'error': '#ff4444',
        'success': '#4CAF50', 
        'info': '#2196F3'
    };
    
    alert.style.background = colors[type] || colors.info;
    document.body.appendChild(alert);
    
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alert.remove(), 300);
        }
    }, 5000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    // Add loading animation to tool cards
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Add CSS animations
const additionalStyles = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Google Adsense placeholder
function loadAdsense() {
    console.log('Adsense loading...');
}