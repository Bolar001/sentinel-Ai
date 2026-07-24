import React, { useState } from 'react';
import { Shield, AlertTriangle, Users, Truck, Home, Activity, Navigation, ArrowUpRight, CheckCircle, Clock } from 'lucide-react';
import MapView from './MapView';

export default function AgencyDashboard({ regions, activeRegion, setActiveRegion, incidents, selectedIncident: propSelected, setSelectedIncident: propSetSelected }) {
  const [internalSelected, setInternalSelected] = useState(incidents[0] || null);
  const selectedIncident = propSelected !== undefined ? propSelected : internalSelected;
  const setSelectedIncident = propSetSelected || setInternalSelected;

  const totalIncidents = incidents.length;
  const criticalCount = incidents.filter(i => i.priority === 'Critical' || i.severityIndex > 75).length;

  const shelters = activeRegion.shelters || [];
  const totalShelterCapacity = shelters.reduce((acc, s) => acc + s.capacity, 0);
  const totalOccupied = shelters.reduce((acc, s) => acc + s.occupied, 0);
  const shelterOccupancyPercent = totalShelterCapacity ? Math.round((totalOccupied / totalShelterCapacity) * 100) : 45;

  return (
    <div>
      
      {/* Region Switcher & Command Header */}
      <div className="glass-panel glass-panel-glow" style={{ padding: '20px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Shield color="var(--primary-cyan)" size={24} />
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>NEMA / SEMA MULTI-AGENCY EMERGENCY COMMAND CENTER</h2>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            Unified real-time incident monitoring, AI rescue prioritization, and autonomous resource dispatching.
          </p>
        </div>

        {/* Region Selector dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Active Sector:</span>
          <select
            value={activeRegion.id}
            onChange={(e) => {
              const r = regions.find(x => x.id === e.target.value);
              if (r) setActiveRegion(r);
            }}
            style={{ padding: '10px 16px', background: 'rgba(0, 242, 254, 0.1)', border: '1px solid var(--border-accent)', borderRadius: '8px', color: 'var(--primary-cyan)', fontSize: '0.9rem', fontWeight: 700, outline: 'none', cursor: 'pointer' }}
          >
            {regions.map(r => (
              <option key={r.id} value={r.id} style={{ background: '#0b0f19', color: '#fff' }}>{r.name} ({r.state})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        
        {/* Metric 1 */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(255, 77, 77, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangle color="#ff4d4d" size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Incidents</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ff4d4d' }}>
              {totalIncidents} <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>({criticalCount} Critical)</span>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(0, 242, 254, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users color="var(--primary-cyan)" size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Exposed Population</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>
              18,450 <span style={{ fontSize: '0.75rem', color: 'var(--primary-cyan)', fontWeight: 600 }}>At Risk</span>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(255, 183, 3, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Home color="#ffb703" size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Shelter Occupancy</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffb703' }}>
              {shelterOccupancyPercent}% <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>({totalOccupied}/{totalShelterCapacity})</span>
            </div>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Truck color="#34d399" size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Rescues</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>
              {activeRegion.emergencyUnits?.length || 3} Squads <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>Deployed</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Dashboard Layout */}
      <div className="grid-3" style={{ gridTemplateColumns: '1.2fr 1fr 1fr', alignItems: 'start' }}>
        
        {/* Column 1: Live Incident Feed & AI Prioritization Queue */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} color="var(--emergency-red)" />
              AI Rescue Prioritization Queue
            </h3>
            <span className="badge badge-critical">{incidents.length} INCIDENTS</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '520px', overflowY: 'auto', paddingRight: '4px' }}>
            {incidents.map((inc) => {
              const isSelected = selectedIncident?.id === inc.id;
              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    background: isSelected ? 'rgba(0, 242, 254, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? '1px solid var(--primary-cyan)' : '1px solid var(--border-color)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span className={`badge ${inc.priority === 'Critical' ? 'badge-critical' : 'badge-warning'}`}>
                      {inc.priority || 'CRITICAL'} (Score {inc.severityIndex || 88})
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {new Date(inc.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{inc.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: 1.4 }}>
                    {inc.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--primary-cyan)' }}>
                    <span>Depth: <strong>{inc.waterDepthCategory}</strong></span>
                    <span>AI Confidence: <strong>{inc.aiAnalysis?.confidence ? `${(inc.aiAnalysis.confidence * 100).toFixed(0)}%` : '94%'}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 2: Selected Incident Detail & Vision Verification */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={18} color="var(--primary-cyan)" />
            AI Incident Intelligence & Dispatch
          </h3>

          {selectedIncident ? (
            <div>
              {/* Photo Box */}
              <div style={{ width: '100%', height: '180px', borderRadius: '10px', overflow: 'hidden', marginBottom: '14px', position: 'relative' }}>
                <img src={selectedIncident.photoUrl} alt="Incident" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '10px', right: '10px' }} className="badge badge-success">
                  {selectedIncident.status || 'VERIFIED_BY_VISION_AI'}
                </div>
              </div>

              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{selectedIncident.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                Reporter: <strong>{selectedIncident.reporterName}</strong> ({selectedIncident.reporterPhone})
              </p>

              {/* AI Vision Diagnostics Grid */}
              <div style={{ background: 'rgba(255, 255, 255, 0.04)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '16px', fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary-cyan)', marginBottom: '6px' }}>🤖 Vision AI Diagnostic Features:</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', color: 'var(--text-main)' }}>
                  <div>Road Status: <strong>{selectedIncident.aiAnalysis?.blockedRoads ? 'BLOCKED' : 'Passable'}</strong></div>
                  <div>Power Risk: <strong>{selectedIncident.aiAnalysis?.submergedPower ? 'HIGH (CUT POWER)' : 'Normal'}</strong></div>
                  <div>Structural Threat: <strong>{selectedIncident.aiAnalysis?.structuralThreat ? 'CRITICAL' : 'Low'}</strong></div>
                  <div>Est Depth: <strong>{selectedIncident.waterDepthCategory}</strong></div>
                </div>
              </div>

              {/* Action Dispatch Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  className="btn btn-emergency"
                  style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
                  onClick={() => alert(`DISPATCH ORDER SENT: Marine Rescue Boat & Paramedic Unit allocated to ${selectedIncident.locationName}`)}
                >
                  <Truck size={16} />
                  DISPATCH MARINE RESCUE BOAT & SQUAD
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
                  onClick={() => alert(`SHELTER REROUTE ORDER: Directed local citizens to ${shelters[0]?.name || 'Primary Relief Shelter'}`)}
                >
                  <Home size={16} />
                  REROUTE CITIZENS TO NEAREST SHELTER
                </button>
              </div>
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Select an incident from the queue to view AI diagnostic details.</p>
          )}
        </div>

        {/* Column 3: Safe Route GIS & Shelter Allocator */}
        <div>
          {/* Safe Route GIS Map */}
          <div className="glass-panel" style={{ padding: '16px', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Navigation size={16} color="var(--primary-cyan)" />
              Evacuation Route & Hazard Corridor Map
            </h4>
            <div style={{ height: '240px' }}>
              <MapView
                center={activeRegion.coordinates}
                zoom={activeRegion.zoom}
                incidents={incidents}
                shelters={shelters}
              />
            </div>
          </div>

          {/* Shelter Capacity Matrix */}
          <div className="glass-panel" style={{ padding: '16px' }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Home size={16} color="#ffb703" />
              Shelter Occupancy & Supplies Matrix
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {shelters.map(sh => (
                <div key={sh.id} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                    <span>{sh.name}</span>
                    <span style={{ color: '#ffb703' }}>{sh.occupied} / {sh.capacity}</span>
                  </div>
                  {/* Progress bar */}
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${(sh.occupied / sh.capacity) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #ffb703, #ff4d4d)' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
