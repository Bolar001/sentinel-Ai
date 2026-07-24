import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthBarrier from './components/AuthBarrier';
import CitizenPortal from './components/CitizenPortal';
import CommandCenter from './components/CommandCenter';

export default function App() {
  const [role, setRole] = useState(null); // null (AuthBarrier) | 'citizen' | 'agency'
  const [activeAgency, setActiveAgency] = useState('NEMA National Command');
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  
  const [regions, setRegions] = useState([]);
  const [activeRegion, setActiveRegion] = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch initial data from Express backend
  useEffect(() => {
    async function fetchData() {
      try {
        const [regRes, incRes] = await Promise.all([
          fetch('/api/regions'),
          fetch('/api/incidents')
        ]);
        const regData = await regRes.json();
        const incData = await incRes.json();

        if (regData.success) {
          setRegions(regData.regions);
          setActiveRegion(regData.regions[0]);
        }

        if (incData.success) {
          setIncidents(incData.incidents);
        }
      } catch (err) {
        console.error('Error fetching sentinel data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleReportSubmit = async (reportPayload) => {
    const res = await fetch('/api/incidents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reportPayload)
    });
    const data = await res.json();
    if (data.success) {
      setIncidents((prev) => [data.incident, ...prev]);
    }
    return data;
  };

  const handleSelectRole = (selectedRole, agencyName = '') => {
    setRole(selectedRole);
    if (agencyName) setActiveAgency(agencyName);
  };

  const handleSwitchRole = () => {
    setRole(null);
  };

  if (loading || !activeRegion) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#080c14', color: '#00f2fe', gap: '16px' }}>
        <div className="pulse-dot-cyan" style={{ width: '24px', height: '24px' }}></div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Initializing Sentinel AI Multi-Agent Platform...</h2>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar
        role={role}
        activeAgency={activeAgency}
        onSwitchRole={handleSwitchRole}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        activeThreatLevel="EXTREME RED ALERT (88%)"
      />

      <main>
        {!role && (
          <AuthBarrier onSelectRole={handleSelectRole} />
        )}

        {role === 'citizen' && (
          <CitizenPortal
            regions={regions}
            activeRegion={activeRegion}
            setActiveRegion={setActiveRegion}
            incidents={incidents}
            onReportSubmit={handleReportSubmit}
            selectedLanguage={selectedLanguage}
          />
        )}

        {role === 'agency' && (
          <CommandCenter
            regions={regions}
            activeRegion={activeRegion}
            setActiveRegion={setActiveRegion}
            incidents={incidents}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '40px' }}>
        <p>Sentinel AI – Emergency Disaster Intelligence & Multi-Agent Coordination Platform © 2026</p>
        <p style={{ marginTop: '4px', fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Tagline: "AI that predicts, understands, and coordinates disaster response before it's too late."
        </p>
      </footer>
    </div>
  );
}
