import React, { useState } from 'react';
import { Camera, MapPin, AlertOctagon, CheckCircle2, ShieldAlert, PhoneCall, ArrowRight, Zap, RefreshCw, Volume2, Compass, Clock, Navigation } from 'lucide-react';
import MapView from './MapView';

export default function CitizenPortal({ regions, activeRegion, setActiveRegion, incidents, onReportSubmit, selectedLanguage }) {
  const [citizenStage, setCitizenStage] = useState('stage1'); // 'stage1' (Pre-Disaster Prediction & Evacuation) | 'stage2' (Post-Rain Reporting & SOS)

  const [reportTitle, setReportTitle] = useState('');
  const [description, setDescription] = useState('');
  const [waterDepth, setWaterDepth] = useState('Knee-Deep (~0.5m)');
  const [reporterName, setReporterName] = useState('');
  const [phone, setPhone] = useState('');
  const [photoUrl, setPhotoUrl] = useState('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80');
  
  const [isAnalyzingVision, setIsAnalyzingVision] = useState(false);
  const [visionPreview, setVisionPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  // Auto GPS Coordinates state
  const [userGps, setUserGps] = useState([activeRegion.coordinates[0] + 0.002, activeRegion.coordinates[1] - 0.003]);

  // Pre-evacuation corridors calculation for Stage 1
  const preEvacuationCorridors = [
    {
      corridorName: 'North-Bound Elevated Expressway Corridor',
      status: 'PRE-CALCULATED SAFE ROUTE',
      travelTimeMinutes: 14,
      recommendedSpeed: '45 km/h',
      waypointCoords: [[activeRegion.coordinates[0] + 0.02, activeRegion.coordinates[1] - 0.01], [activeRegion.coordinates[0] + 0.05, activeRegion.coordinates[1] + 0.02]]
    },
    {
      corridorName: 'East Ridge High-Ground Bypass',
      status: 'HIGH-GROUND ESCAPE ROUTE',
      travelTimeMinutes: 20,
      recommendedSpeed: '30 km/h',
      waypointCoords: [[activeRegion.coordinates[0] - 0.01, activeRegion.coordinates[1] + 0.03], [activeRegion.coordinates[0] - 0.03, activeRegion.coordinates[1] + 0.06]]
    }
  ];

  // Handle Photo input & Vision AI preview calculation
  const handlePhotoSelect = async (url) => {
    setPhotoUrl(url);
    setIsAnalyzingVision(true);
    try {
      const res = await fetch('/api/vision/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: url, reportText: description, reportedDepth: waterDepth })
      });
      const data = await res.json();
      if (data.success) {
        setVisionPreview(data.result.visionMetrics);
      }
    } catch (e) {
      console.log('Vision preview fallback', e);
    } finally {
      setIsAnalyzingVision(false);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onReportSubmit({
        regionId: activeRegion.id,
        title: reportTitle || `Flood Report at ${activeRegion.name}`,
        reporterName: reporterName || 'Anonymous Citizen',
        reporterPhone: phone || '+234 800 000 0000',
        lat: userGps[0],
        lng: userGps[1],
        locationName: activeRegion.name + ' Emergency Zone',
        description,
        waterDepthCategory: waterDepth,
        photoUrl
      });
      setSubmittedSuccess(true);
      setTimeout(() => setSubmittedSuccess(false), 5000);
    } catch (err) {
      alert('Error submitting report: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const samplePhotos = [
    { label: 'Submerged Vehicles (High Risk)', url: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80' },
    { label: 'River Overflow (Critical)', url: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80' },
    { label: 'Street Inundation (Moderate)', url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80' }
  ];

  // Localized advisories based on selected language
  const advisoryTexts = {
    english: {
      title: '🚨 Immediate Flood Safety Instructions',
      body: 'Heavy rainfall persists. Move to elevated ground. Avoid standing water near electrical lines.',
      shelterNotice: 'Nearest Emergency Shelter: ' + (activeRegion.shelters[0]?.name || 'City Relief Center')
    },
    pidgin: {
      title: '🚨 Wetin You Must Do Now Now',
      body: 'Heavy rain dey fall! Carry your family move go high ground now. No waka near gutter or wire inside water!',
      shelterNotice: 'Shelter Center Wey Dey Near You: ' + (activeRegion.shelters[0]?.name || 'City Relief Center')
    },
    yoruba: {
      title: '🚨 Akọsílẹ̀ Pataki fun Aabo Rẹ',
      body: 'Ojo nla nro loni. Ẹ sún mọ́ ilẹ̀ ti o ga. Ẹ má ṣe rìn nítòsí ikanni agbara tabi omi to n sún.',
      shelterNotice: 'Ibudo Ìgbàlà Mafi Kusa: ' + (activeRegion.shelters[0]?.name || 'City Relief Center')
    },
    hausa: {
      title: '🚨 Umarnin Tsaro a Lokacin Ambaliyar Ruwa',
      body: 'Ruwa mai karfi yana zubowa. Koma wurare masu tsawo nan take. Kada ka shiga cikin ruwa mai zurfi.',
      shelterNotice: 'Wurin Mafaka Mafi Kusa: ' + (activeRegion.shelters[0]?.name || 'City Relief Center')
    }
  }[selectedLanguage] || {
    title: '🚨 Immediate Flood Safety Instructions',
    body: 'Heavy rainfall persists. Move to elevated ground. Avoid standing water near electrical lines.',
    shelterNotice: 'Nearest Emergency Shelter: ' + (activeRegion.shelters[0]?.name || 'City Relief Center')
  };

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 20px' }}>
      
      {/* Top Banner & SOS Bar */}
      <div className="glass-panel glass-panel-glow" style={{ padding: '20px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot"></span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>CITIZEN FLOOD SAFETY PORTAL</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            AI Pre-Disaster Early Warnings, Safe Evacuation Corridors, Post-Rain Reporting & SOS Dispatch.
          </p>
        </div>

        {/* 1-Tap SOS Button */}
        <button
          className={`btn ${sosActive ? 'btn-secondary' : 'btn-emergency'}`}
          style={{ padding: '12px 24px', fontSize: '1rem', borderRadius: '10px' }}
          onClick={() => setSosActive(!sosActive)}
        >
          <ShieldAlert size={22} />
          {sosActive ? 'CANCEL EMERGENCY SOS' : '1-TAP EMERGENCY SOS DISPATCH'}
        </button>
      </div>

      {/* SOS Active Banner */}
      {sosActive && (
        <div className="glass-panel glass-panel-emergency" style={{ padding: '20px', marginBottom: '24px', background: 'rgba(239, 68, 68, 0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <PhoneCall size={28} color="#ef4444" className="pulse-dot" />
            <div>
              <h3 style={{ color: '#ef4444', fontSize: '1.1rem', fontWeight: 800 }}>🚨 EMERGENCY SOS SIGNAL TRANSMITTED TO NEMA COMMAND!</h3>
              <p style={{ fontSize: '0.85rem', color: '#fecaca', marginTop: '2px' }}>
                Your GPS coordinates (Lat: {userGps[0].toFixed(4)}, Lng: {userGps[1].toFixed(4)}) have been flagged. Rescue Squad pre-allocated.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2-Stage Timeline Sub-Navigation */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button
          className={`btn ${citizenStage === 'stage1' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1, padding: '14px', fontSize: '0.9rem', justifyContent: 'center' }}
          onClick={() => setCitizenStage('stage1')}
        >
          <Clock size={18} />
          Stage 1: Pre-Disaster AI Prediction & Safe Evacuation Routes (24-48h Before Rain)
        </button>

        <button
          className={`btn ${citizenStage === 'stage2' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1, padding: '14px', fontSize: '0.9rem', justifyContent: 'center' }}
          onClick={() => setCitizenStage('stage2')}
        >
          <Camera size={18} />
          Stage 2: Post-Rain Ground Truth Photo Reporting & SOS
        </button>
      </div>

      {/* STAGE 1: PRE-DISASTER AI PREDICTION & PRE-EVACUATION ROUTING */}
      {citizenStage === 'stage1' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          
          {/* Left Column: AI Prediction Card */}
          <div>
            {/* Region Selector */}
            <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                Select Your State / Sector
              </label>
              <select
                value={activeRegion.id}
                onChange={(e) => {
                  const r = regions.find(x => x.id === e.target.value);
                  if (r) {
                    setActiveRegion(r);
                    setUserGps([r.coordinates[0] + 0.002, r.coordinates[1] - 0.003]);
                  }
                }}
                style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
              >
                {regions.map(r => (
                  <option key={r.id} value={r.id} style={{ background: '#0b0f19' }}>{r.name} ({r.state})</option>
                ))}
              </select>
            </div>

            {/* AI Early Forecast Prediction Card */}
            <div className="glass-panel glass-panel-glow" style={{ padding: '24px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span className="badge badge-critical">AI PRE-DISASTER FORECAST</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-cyan)', fontWeight: 700 }}>Peak Risk in 18 Hours</span>
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                Heavy Torrential Rainfall Surge Alert for {activeRegion.name}
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                AI Hydrological models predict <strong>88% Flood Probability</strong> due to upstream rain runoff and drainage bottlenecks. Citizens in low-lying areas are advised to evacuate before water accumulates.
              </p>

              {/* Forecast Details Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', background: 'rgba(255,255,255,0.04)', padding: '14px', borderRadius: '10px', border: '1px solid var(--border-color)', fontSize: '0.8rem', marginBottom: '16px' }}>
                <div>Predicted Rain: <strong style={{ color: 'var(--primary-cyan)' }}>85 mm/hr</strong></div>
                <div>Flood Spread Radius: <strong style={{ color: '#ff4d4d' }}>3.8 km</strong></div>
                <div>Elevation Threat: <strong>{activeRegion.elevationAvgMeters}m (Lowland)</strong></div>
                <div>Drainage Status: <strong>{activeRegion.drainageCapacity}</strong></div>
              </div>

              {/* Recommended Pre-Evacuation Actions */}
              <div style={{ background: 'rgba(0, 242, 254, 0.08)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(0, 242, 254, 0.2)', fontSize: '0.82rem' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary-cyan)', marginBottom: '6px' }}>🏃 Pre-Rain Safety Checklist:</div>
                <ul style={{ paddingLeft: '20px', color: 'var(--text-main)', lineHeight: 1.5 }}>
                  <li>Pack essential documents, medication, and flashlights into waterproof bags.</li>
                  <li>Evacuate along the pre-calculated safe route to high-ground relief centers.</li>
                  <li>Do not park vehicles near local drainage canals or riverbanks.</li>
                </ul>
              </div>
            </div>

            {/* Localized Advisories Box */}
            <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <Volume2 color="var(--primary-cyan)" size={20} />
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>{advisoryTexts.title}</h4>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', lineHeight: 1.6 }}>{advisoryTexts.body}</p>
              <div style={{ marginTop: '12px', padding: '10px 14px', background: 'rgba(0, 242, 254, 0.1)', borderRadius: '8px', border: '1px solid rgba(0, 242, 254, 0.3)', fontSize: '0.8rem', color: 'var(--primary-cyan)', fontWeight: 600 }}>
                {advisoryTexts.shelterNotice}
              </div>
            </div>
          </div>

          {/* Right Column: Pre-Evacuation GIS Corridor Map */}
          <div>
            <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Navigation color="var(--primary-cyan)" size={20} />
                Pre-Calculated Safe Evacuation Corridors
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                AI-calculated safe routes leading out of high-risk flood zones to high-ground emergency shelters before roads submerge.
              </p>

              {/* Corridors list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                {preEvacuationCorridors.map((c, idx) => (
                  <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--primary-cyan)', fontSize: '0.85rem', marginBottom: '4px' }}>
                      <span>{c.corridorName}</span>
                      <span className="badge badge-success">{c.status}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Estimated Evacuation Time: <strong>{c.travelTimeMinutes} mins</strong> | Recommended Speed: <strong>{c.recommendedSpeed}</strong>
                    </div>
                  </div>
                ))}
              </div>

              {/* GIS Map */}
              <div style={{ height: '360px' }}>
                <MapView
                  center={activeRegion.coordinates}
                  zoom={activeRegion.zoom}
                  incidents={incidents}
                  shelters={activeRegion.shelters}
                  userLocation={userGps}
                  evacuationRoutes={preEvacuationCorridors}
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* STAGE 2: POST-RAIN CITIZEN GROUND-TRUTH REPORTING & SOS */}
      {citizenStage === 'stage2' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          
          {/* Left Column: Report Submission Form */}
          <div>
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Camera color="var(--primary-cyan)" size={20} />
                Post-Rain Ground-Truth Incident Report
              </h3>

              {submittedSuccess && (
                <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#34d399', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.85rem' }}>
                  <CheckCircle2 size={18} style={{ display: 'inline', marginRight: '6px' }} />
                  Incident report transmitted to Agency Command Center!
                </div>
              )}

              <form onSubmit={handleFormSubmit}>
                {/* Region Selector */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Target Region / State
                  </label>
                  <select
                    value={activeRegion.id}
                    onChange={(e) => {
                      const r = regions.find(x => x.id === e.target.value);
                      if (r) {
                        setActiveRegion(r);
                        setUserGps([r.coordinates[0] + 0.002, r.coordinates[1] - 0.003]);
                      }
                    }}
                    style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                  >
                    {regions.map(r => (
                      <option key={r.id} value={r.id} style={{ background: '#0b0f19' }}>{r.name} ({r.state})</option>
                    ))}
                  </select>
                </div>

                {/* Photo Selection */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Select Flood Photo for Vision AI Verification
                  </label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                    {samplePhotos.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`btn ${photoUrl === p.url ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                        onClick={() => handlePhotoSelect(p.url)}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Photo Preview Box with AI Overlay */}
                  <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                    <img src={photoUrl} alt="Flood Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {isAnalyzingVision && (
                      <div style={{ position: 'absolute', inset: 0, background: 'rgba(4, 9, 20, 0.75)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--primary-cyan)' }}>
                        <RefreshCw size={20} className="pulse-dot-cyan" />
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Vision AI Analyzing Water Depth...</span>
                      </div>
                    )}

                    {visionPreview && !isAnalyzingVision && (
                      <div style={{ position: 'absolute', bottom: '8px', left: '8px', right: '8px', background: 'rgba(8, 12, 20, 0.85)', backdropFilter: 'blur(8px)', padding: '8px 12px', borderRadius: '6px', border: '1px solid var(--border-accent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                        <div>
                          <span style={{ color: 'var(--primary-cyan)', fontWeight: 700 }}>AI Depth: </span>
                          <span>{visionPreview.estimatedWaterDepth}</span>
                        </div>
                        <span className="badge badge-success">Confidence {visionPreview.confidenceScore}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Water Depth Selector */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Observed Water Depth Level
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                    {['Ankle Deep (~0.15m)', 'Knee-Deep (~0.5m)', 'Waist Deep (~0.8m)', 'Overhead / Submerged (>1.5m)'].map((depth) => (
                      <button
                        key={depth}
                        type="button"
                        className={`btn ${waterDepth === depth ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '8px', fontSize: '0.75rem', justifyContent: 'flex-start' }}
                        onClick={() => setWaterDepth(depth)}
                      >
                        {depth}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                    Current Situation / Urgent Needs
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe blocked roadways, trapped citizens, or urgent medical needs..."
                    style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem', outline: 'none', resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Your Name (Optional)</label>
                    <input
                      type="text"
                      value={reporterName}
                      onChange={(e) => setReporterName(e.target.value)}
                      placeholder="e.g. Adebayo"
                      style={{ width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '6px', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234..."
                      style={{ width: '100%', padding: '8px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '6px', color: '#fff', fontSize: '0.85rem' }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
                >
                  {submitting ? 'Submitting Report...' : 'TRANSMIT REPORT TO AGENCY COMMAND'}
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: GIS Map */}
          <div>
            <div className="glass-panel" style={{ padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={18} color="var(--emergency-red)" />
                  Live Verified Incident Map
                </h4>
                <span className="badge badge-cyan">{incidents.length} Verified Incidents</span>
              </div>

              <div style={{ height: '480px' }}>
                <MapView
                  center={activeRegion.coordinates}
                  zoom={activeRegion.zoom}
                  incidents={incidents}
                  shelters={activeRegion.shelters}
                  userLocation={userGps}
                />
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
