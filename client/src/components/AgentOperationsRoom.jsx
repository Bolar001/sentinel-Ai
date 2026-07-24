import React, { useState } from 'react';
import { Cpu, Play, CheckCircle2, AlertOctagon, Terminal, Zap, RefreshCw, CloudRain, Eye, Compass, Users, Truck, MessageSquare, ShieldCheck } from 'lucide-react';

export default function AgentOperationsRoom({ regions, activeRegion, setActiveRegion }) {
  const [rainfallMm, setRainfallMm] = useState(85);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState(null);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);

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

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    setSimulationResult(null);
    setActiveAgentIndex(0);

    // Progressive visual agent execution animation
    for (let i = 0; i < agentsList.length; i++) {
      setActiveAgentIndex(i);
      await new Promise(r => setTimeout(r, 450));
    }

    try {
      const res = await fetch('/api/agents/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          regionId: activeRegion.id,
          rainfallMmHr: rainfallMm
        })
      });
      const data = await res.json();
      if (data.success) {
        setSimulationResult(data.data);
      }
    } catch (e) {
      console.error('Simulation error:', e);
    } finally {
      setIsSimulating(false);
      setActiveAgentIndex(-1);
    }
  };

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 20px' }}>
      
      {/* Simulation Control Header */}
      <div className="glass-panel glass-panel-glow" style={{ padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Cpu color="var(--primary-cyan)" size={28} />
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>8-AGENT AUTONOMOUS DISASTER ORCHESTRATION ROOM</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
              Simulate heavy rainfall events in real time to observe multi-agent reasoning, inter-agent data passing, and automated emergency action synthesis.
            </p>
          </div>

          {/* Trigger Button */}
          <button
            className="btn btn-primary"
            style={{ padding: '14px 28px', fontSize: '1rem', borderRadius: '10px' }}
            disabled={isSimulating}
            onClick={handleRunSimulation}
          >
            {isSimulating ? <RefreshCw size={20} className="pulse-dot-cyan" /> : <Play size={20} />}
            {isSimulating ? 'MULTI-AGENT PIPELINE EXECUTING...' : 'TRIGGER HEAVY RAIN DISASTER SIMULATION'}
          </button>

        </div>

        {/* Controls Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px', marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          {/* Sector Selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              Target Disaster Region
            </label>
            <select
              value={activeRegion.id}
              onChange={(e) => {
                const r = regions.find(x => x.id === e.target.value);
                if (r) setActiveRegion(r);
              }}
              style={{ width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
            >
              {regions.map(r => (
                <option key={r.id} value={r.id} style={{ background: '#0b0f19' }}>{r.name} ({r.state})</option>
              ))}
            </select>
          </div>

          {/* Rainfall Intensity Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
              <span>Simulated Rainfall Rate (mm/hr):</span>
              <strong style={{ color: rainfallMm > 70 ? '#ff4d4d' : 'var(--primary-cyan)' }}>
                {rainfallMm} mm/hr ({rainfallMm > 80 ? 'Extreme Flash Flood Risk' : rainfallMm > 50 ? 'Heavy Rainfall' : 'Moderate Rain'})
              </strong>
            </div>
            <input
              type="range"
              min="20"
              max="130"
              value={rainfallMm}
              onChange={(e) => setRainfallMm(parseInt(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary-cyan)', cursor: 'pointer' }}
            />
          </div>
        </div>
      </div>

      {/* 8-Agent Visual Topology Grid */}
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Zap color="var(--primary-cyan)" size={20} />
        Autonomous Agent Network Topology
      </h3>

      <div className="grid-4" style={{ marginBottom: '24px' }}>
        {agentsList.map((ag, idx) => {
          const IconComp = ag.icon;
          const isActive = activeAgentIndex === idx;
          const isDone = simulationResult && !isSimulating;

          return (
            <div
              key={ag.id}
              className={`glass-panel ${isActive ? 'glass-panel-glow' : ''}`}
              style={{
                padding: '16px',
                borderRadius: '12px',
                border: isActive ? `2px solid ${ag.color}` : '1px solid var(--border-color)',
                background: isActive ? 'rgba(0, 242, 254, 0.1)' : 'var(--bg-card)',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: `${ag.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IconComp size={20} color={ag.color} />
                </div>
                {isActive && <span className="pulse-dot-cyan"></span>}
                {isDone && <CheckCircle2 size={18} color="#34d399" />}
              </div>

              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                Agent {ag.id}: {ag.name}
              </h4>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {ag.role}
              </p>
            </div>
          );
        })}
      </div>

      {/* Real-time Agent Log Stream & Executive Action Plan */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        
        {/* Left Column: Live Agent Log Stream */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} color="var(--primary-cyan)" />
            Real-Time Inter-Agent Reasoning Logs
          </h3>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', background: '#04070d', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', maxHeight: '450px', overflowY: 'auto' }}>
            {simulationResult ? (
              simulationResult.agentLogs.map((log, i) => (
                <div key={i} style={{ marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--primary-cyan)', fontWeight: 700, marginBottom: '2px' }}>
                    <span>▶ {log.agentName}</span>
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.7rem' }}>{new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <p style={{ color: '#e2e8f0', margin: '4px 0', lineHeight: 1.4 }}>{log.findingsSummary}</p>
                </div>
              ))
            ) : (
              <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '40px 0' }}>
                Click "TRIGGER HEAVY RAIN DISASTER SIMULATION" above to watch all 8 autonomous agents collaborate in real time.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Executive Prioritized Action Plan */}
        <div className="glass-panel" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="var(--success-emerald)" />
            Executive Decision Coordinator Master Output
          </h3>

          {simulationResult ? (
            <div>
              {/* Executive Summary Metrics */}
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <div>Threat Tier: <strong style={{ color: '#ef4444' }}>{simulationResult.overallThreatLevel}</strong></div>
                <div>Flood Prob: <strong style={{ color: 'var(--primary-cyan)' }}>{simulationResult.summaryReport.floodProbability}</strong></div>
                <div>Exposed Pop: <strong>{simulationResult.summaryReport.affectedPopulation}</strong></div>
              </div>

              {/* Action List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {simulationResult.executivePrioritizedActions.map((act) => (
                  <div key={act.step} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-cyan)' }}>
                        STEP {act.step}: {act.category}
                      </span>
                      <span className="badge badge-success">{act.status}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#fff', margin: '4px 0', lineHeight: 1.4 }}>
                      {act.action}
                    </p>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Delegated to: <strong>{act.assignedAgent}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--text-dim)', textAlign: 'center', padding: '40px 0' }}>
              Executive Decision Coordinator report will generate upon simulation completion.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
