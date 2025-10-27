const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

// YouTube Downloader API
app.get('/api/youtube/download', async (req, res) => {
    try {
        const videoUrl = req.query.url;
        const quality = req.query.quality || 'highest';
        
        if (!videoUrl) {
            return res.status(400).json({ error: 'URL is required' });
        }

        if (!ytdl.validateURL(videoUrl)) {
            return res.status(400).json({ error: 'Invalid YouTube URL' });
        }

        const info = await ytdl.getInfo(videoUrl);
        const title = info.videoDetails.title.replace(/[^\w\s]/gi, '');
        
        let format = 'mp4';
        let mimeType = 'video/mp4';
        let qualitySetting = 'highest';

        // Quality settings mapping
        const qualityMap = {
            '1080': '137',
            '720': '22',
            '480': '135',
            '360': '18',
            'mp3': 'highestaudio',
            'm4a': '140'
        };

        qualitySetting = qualityMap[quality] || 'highest';

        if (quality === 'mp3' || quality === 'm4a') {
            format = quality === 'mp3' ? 'mp3' : 'm4a';
            mimeType = quality === 'mp3' ? 'audio/mpeg' : 'audio/mp4';
        }

        res.header('Content-Disposition', `attachment; filename="${title}.${format}"`);
        res.header('Content-Type', mimeType);

        ytdl(videoUrl, {
            quality: qualitySetting,
            filter: (quality === 'mp3' || quality === 'm4a') ? 'audioonly' : 'videoandaudio'
        }).pipe(res);

    } catch (error) {
        console.error('YouTube Download Error:', error);
        res.status(500).json({ error: 'Download failed' });
    }
});

// Other APIs (simple versions)
app.get('/api/instagram/download', async (req, res) => {
    res.json({ message: 'Instagram download coming soon' });
});

app.get('/api/pinterest/download', async (req, res) => {
    res.json({ message: 'Pinterest download coming soon' });
});

app.post('/api/pdf/reduce', async (req, res) => {
    res.json({ message: 'PDF compression coming soon' });
});

app.post('/api/photos-to-pdf', async (req, res) => {
    res.json({ message: 'Photos to PDF coming soon' });
});

app.post('/api/image/enhance', async (req, res) => {
    res.json({ message: 'Image enhance coming soon' });
});

app.post('/api/image/compress', async (req, res) => {
    res.json({ message: 'Image compress coming soon' });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Mega Tools Lab Backend is running',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Mega Tools Lab Backend running on http://localhost:${PORT}`);
    console.log(`📹 YouTube Downloader: Ready`);
    console.log(`🔧 Other tools: Coming soon`);
});