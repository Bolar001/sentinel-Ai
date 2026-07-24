const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const dotenv = require('dotenv');

dotenv.config();

const { REGIONS, SAMPLE_INCIDENTS } = require('./data/regionsData');
const { runMultiAgentOrchestration } = require('./agents/decisionCoordinatorAgent');
const { analyzeFloodImage } = require('./agents/visionAgent');

const app = express();
const PORT = process.env.PORT || 5050;

// Setup file upload handling
const storage = multer.memoryStorage();
const upload = multer({ storage });

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// In-memory data store for live incidents and state
let liveIncidents = [...SAMPLE_INCIDENTS];

// API Routes

// 1. Get all regions
app.get('/api/regions', (req, res) => {
  res.json({ success: true, count: REGIONS.length, regions: REGIONS });
});

// 2. Get active incidents
app.get('/api/incidents', (req, res) => {
  const { regionId } = req.query;
  let results = liveIncidents;
  if (regionId) {
    results = results.filter(i => i.regionId === regionId);
  }
  res.json({ success: true, count: results.length, incidents: results });
});

// 3. Submit Citizen Flood Report (Triggers Vision AI + Risk Pipeline)
app.post('/api/incidents', upload.single('photo'), async (req, res) => {
  try {
    const {
      regionId = 'lagos-lekki',
      title = 'Citizen Flood Report',
      reporterName = 'Anonymous Citizen',
      reporterPhone = '',
      lat,
      lng,
      locationName = 'User Reported Location',
      description = '',
      waterDepthCategory = 'Knee-Deep (~0.5m)'
    } = req.body;

    const coordinates = [
      parseFloat(lat) || 6.4584,
      parseFloat(lng) || 3.6015
    ];

    let photoUrl = 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80';
    if (req.file) {
      const base64Data = req.file.buffer.toString('base64');
      photoUrl = `data:${req.file.mimetype};base64,${base64Data}`;
    } else if (req.body.photoUrl) {
      photoUrl = req.body.photoUrl;
    }

    // Run Vision AI Analysis on the report
    const visionAnalysis = await analyzeFloodImage({
      imageUrl: photoUrl,
      reportText: description,
      reportedDepth: waterDepthCategory
    });

    const newIncident = {
      id: 'inc-' + Date.now().toString().slice(-5),
      regionId,
      title,
      reporterName,
      reporterPhone,
      coordinates,
      locationName,
      photoUrl,
      waterDepthCategory: visionAnalysis.visionMetrics.estimatedWaterDepth,
      description,
      timestamp: new Date().toISOString(),
      status: visionAnalysis.visionMetrics.verificationStatus,
      severityIndex: visionAnalysis.visionMetrics.severityIndex,
      priority: visionAnalysis.visionMetrics.severityIndex > 80 ? 'Critical' : 'High',
      aiAnalysis: visionAnalysis.visionMetrics
    };

    liveIncidents.unshift(newIncident);

    res.status(201).json({
      success: true,
      message: 'Emergency incident report verified and submitted to Sentinel AI Engine.',
      incident: newIncident,
      visionEvaluation: visionAnalysis
    });
  } catch (error) {
    console.error('Error submitting incident:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 4. Standalone Vision AI Image Evaluation Endpoint
app.post('/api/vision/analyze', async (req, res) => {
  try {
    const { imageUrl, reportText, reportedDepth } = req.body;
    const visionResult = await analyzeFloodImage({ imageUrl, reportText, reportedDepth });
    res.json({ success: true, result: visionResult });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 5. Multi-Agent Orchestration & Live Simulation Endpoint
app.post('/api/agents/orchestrate', async (req, res) => {
  try {
    const { regionId = 'lagos-lekki', rainfallMmHr = 75, customImageReport } = req.body;
    const region = REGIONS.find(r => r.id === regionId) || REGIONS[0];
    const regionIncidents = liveIncidents.filter(i => i.regionId === region.id);

    const orchestrationResult = await runMultiAgentOrchestration({
      region,
      rainfallMmHr: parseFloat(rainfallMmHr) || 75,
      incidents: regionIncidents,
      customImageReport
    });

    res.json({
      success: true,
      data: orchestrationResult
    });
  } catch (error) {
    console.error('Error running agent orchestration:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Serve client static build
app.use(express.static(path.join(__dirname, '../client/dist')));
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    res.sendFile(path.resolve(__dirname, '../client', 'dist', 'index.html'));
  } else {
    next();
  }
});

app.listen(PORT, () => {
  console.log(`⚡ Sentinel AI Multi-Agent Backend Server running on port ${PORT}`);
});
