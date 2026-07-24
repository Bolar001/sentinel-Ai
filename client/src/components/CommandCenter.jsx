import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, ShieldCheck, Zap, RefreshCw, Play, ChevronDown, ChevronUp, Activity, CheckCircle2, CloudRain, Eye, Compass, Users, Truck, MessageSquare } from 'lucide-react';
import AgencyDashboard from './AgencyDashboard';

export default function CommandCenter({ regions, activeRegion, setActiveRegion, incidents }) {
  const [showSimulator, setShowSimulator] = useState(false);
  const [rainfallMm, setRainfallMm] = useState(85);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [selectedIncident, setSelectedIncident] = useState(incidents[0] || null);

  const agentsList = [
    { id: 1, name: 'Weather Intelligence Agent', role: 'Rainfall & Storm Vector Analytics', icon: CloudRain, color: '#3b82f6' },
    { id: 2, name: 'Vision Analysis Agent', role: 'Multimodal Photo Depth & Hazard Extraction', icon: Eye, color: '#00f2fe' },
    { id: 3, name: 'Risk Prediction Agent', role: 'Hydrological Terrain Risk & Spread Model', icon: Compass, color: '#ef4444' },
    { id: 4, name: 'Community Impact Agent', role: 'Affected Citizens & Infrastructure Census', icon: Users, color: '#8b5cf6' },
    { id: 5, name: 'Route Optimization Agent', role: 'Safe Evacuation GIS Pathfinding', icon: Compass, color: '#10b981' },
    { id: 6, name: 'Resource Allocation Agent', role: 'Boats, Ambulances & Shelter Matcher', icon: Truck, color: '#ffb703' },
    { id: 7, name: 'Communication Agent', role: 'Multi-Lingual Broadcast (Eng, Pidgin, Yor, Hau)', icon: MessageSquare, color: '#ec4899' },
    { id: 8, name: 'Decision Coordinator Agent', role: 'Executive Master Emergency Action Synthesizer', icon: ShieldCheck, color: '#0284c7' }
  ];

  // Auto-run initial multi-agent pipeline so reasoning feed is populated on mount
  useEffect(() => {
    runOrchestration(rainfallMm);
  }, [activeRegion.id]);

  const runOrchestration = async (rain) => {
    setIsSimulating(true);
    setActiveAgentIndex(0);

    for (let i = 0; i < agentsList.length; i++) {
      setActiveAgentIndex(i);
      await new Promise(r => setTimeout(r, 200));
    }

    try {
      const res = await fetch('/api/agents/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          regionId: activeRegion.id,
          rainfallMmHr: rain
        })
      });
      const data = await res.json();
      if (data.success) {
        setSimulationResult(data.data);
      }
    } catch (e) {
      console.error('Orchestration error:', e);
    } finally {
      setIsSimulating(false);
      setActiveAgentIndex(-1);
    }
  };

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '24px 20px' }}>
      
      {/* Top Main Layout: Agency Dashboard Left (70%), Persistent AI Reasoning Feed Right (30%) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '20px', alignItems: 'start' }} className="command-center-layout">
        
        {/* Main Panel: Agency Command Dashboard */}
        <div style={{ minWidth: 0 }}>
          <AgencyDashboard
            regions={regions}
            activeRegion={activeRegion}
            setActiveRegion={setActiveRegion}
            incidents={incidents}
            selectedIncident={selectedIncident}
            setSelectedIncident={setSelectedIncident}
          />
        </div>

        {/* Persistent Side Panel: Live AI Reasoning Feed & Executive Master Output */}
        <div style={{ position: 'sticky', top: '90px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Panel Header & Simulator Toggle */}
          <div className="glass-panel glass-panel-glow" style={{ padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu color="var(--primary-cyan)" size={20} />
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800 }}>LIVE AI REASONING FEED</h3>
              </div>
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>
                {isSimulating ? 'EXECUTING...' : 'REAL-TIME'}
              </span>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Autonomous 8-agent reasoning stream backing command recommendations for {activeRegion.name}.
            </p>

            {/* Simulator Mode Toggle Button */}
            <button
              className="btn btn-secondary"
              style={{ width: '100%', padding: '8px 12px', fontSize: '0.8rem', justifyContent: 'space-between' }}
              onClick={() => setShowSimulator(!showSimulator)}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={14} color="var(--warning-amber)" />
                {showSimulator ? 'Hide Simulator & Topology' : 'Expand Simulator & Agent Topology'}
              </span>
              {showSimulator ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Expanded Simulator Controls & Topology (Visible when toggled) */}
          {showSimulator && (
            <div className="glass-panel" style={{ padding: '16px', border: '1px solid var(--border-accent)' }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px', color: 'var(--primary-cyan)' }}>
                ⚡ Rainfall Simulation Sandbox
              </h4>

              {/* Slider */}
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                  <span>Rainfall Rate:</span>
                  <strong style={{ color: rainfallMm > 70 ? '#ff4d4d' : 'var(--primary-cyan)' }}>{rainfallMm} mm/hr</strong>
                </div>
                <input
                  type="range"
                  min="20"
                  max="130"
                  value={rainfallMm}
                  onChange={(e) => setRainfallMm(parseInt(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary-cyan)' }}
                />
              </div>

              <button
                className="btn btn-primary"
                style={{ width: '100%', padding: '8px', fontSize: '0.8rem', marginBottom: '14px' }}
                disabled={isSimulating}
                onClick={() => runOrchestration(rainfallMm)}
              >
                {isSimulating ? <RefreshCw size={14} className="pulse-dot-cyan" /> : <Play size={14} />}
                RUN RAINFALL SIMULATION PIPELINE
              </button>

              {/* Mini Agent Topology List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
                {agentsList.map((ag, idx) => {
                  const isActive = activeAgentIndex === idx;
                  return (
                    <div
                      key={ag.id}
                      style={{
                        padding: '6px 10px',
                        borderRadius: '6px',
                        background: isActive ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255,255,255,0.03)',
                        border: isActive ? `1px solid ${ag.color}` : '1px solid var(--border-color)',
                        fontSize: '0.72rem',
                        display: 'flex',
                        alignItems: 'center',
                        justify: 'space-between'
                      }}
                    >
                      <span style={{ fontWeight: 600, color: isActive ? '#fff' : 'var(--text-muted)' }}>
                        {ag.id}. {ag.name}
                      </span>
                      {isActive && <span className="pulse-dot-cyan" style={{ width: '6px', height: '6px' }}></span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Persistent Live Reasoning Feed Stream */}
          <div className="glass-panel" style={{ padding: '16px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={16} color="var(--primary-cyan)" />
              Agent Inter-Reasoning Logs
            </h4>

            {/* Selected Incident Connective Context Badge */}
            {selectedIncident && (
              <div style={{ background: 'rgba(0, 242, 254, 0.08)', padding: '6px 10px', borderRadius: '6px', border: '1px solid rgba(0, 242, 254, 0.2)', marginBottom: '10px', fontSize: '0.72rem' }}>
                Focused Incident: <strong style={{ color: '#fff' }}>{selectedIncident.title}</strong>
              </div>
            )}

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', background: '#04070d', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', maxHeight: '380px', overflowY: 'auto' }}>
              {simulationResult ? (
                simulationResult.agentLogs.map((log, i) => (
                  <div key={i} style={{ marginBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--primary-cyan)', fontWeight: 700, marginBottom: '2px', fontSize: '0.7rem' }}>
                      <span>▶ {log.agentName}</span>
                      <span style={{ color: 'var(--text-dim)' }}>{new Date(log.timestamp).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' })}</span>
                    </div>
                    <p style={{ color: '#cbd5e1', margin: '2px 0', lineHeight: 1.35 }}>{log.findingsSummary}</p>
                  </div>
                ))
              ) : (
                <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '20px 0' }}>
                  Loading agent reasoning logs...
                </div>
              )}
            </div>
          </div>

          {/* Executive Decision Coordinator Master Actions */}
          <div className="glass-panel" style={{ padding: '16px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} color="var(--success-emerald)" />
              Synthesized Master Recommendations
            </h4>

            {simulationResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
                {simulationResult.executivePrioritizedActions.map((act) => (
                  <div key={act.step} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '8px 10px', borderRadius: '6px', border: '1px solid var(--border-color)', fontSize: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: 'var(--primary-cyan)', marginBottom: '2px' }}>
                      <span>STEP {act.step}: {act.category}</span>
                      <span style={{ color: '#34d399', fontSize: '0.65rem' }}>{act.status}</span>
                    </div>
                    <p style={{ color: '#fff', margin: '2px 0', lineHeight: 1.3 }}>{act.action}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem', textAlign: 'center' }}>
                Generating master decision report...
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Responsive Stacking CSS */}
      <style>{`
        @media (max-width: 1100px) {
          .command-center-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </div>
  );
}
