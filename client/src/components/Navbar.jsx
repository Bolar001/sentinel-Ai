import React from 'react';
import { Shield, UserCheck, Lock, Globe, LogOut } from 'lucide-react';

export default function Navbar({ role, activeAgency, onSwitchRole, selectedLanguage, setSelectedLanguage, activeThreatLevel }) {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, background: 'rgba(8, 12, 20, 0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
      {/* Emergency Ticker Bar */}
      <div style={{ background: 'linear-gradient(90deg, #dc2626, #991b1b)', color: '#fff', fontSize: '0.8rem', fontWeight: 600, padding: '4px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="pulse-dot"></span>
          <span>LIVE EMERGENCY ADVISORY: Torrential Rain & Tidal Surge Alert – High Flood Risk in Lagos Lekki, Lokoja & Benue Basins</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>AI Threat Index: <strong style={{ color: '#fde047' }}>{activeThreatLevel || 'EXTREME RED ALERT (88%)'}</strong></span>
        </div>
      </div>

      {/* Main Navbar */}
      <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px' }}>
        
        {/* Brand Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={onSwitchRole}>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)' }}>
            <Shield size={24} color="#040914" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.35rem', fontWeight: 800, background: 'linear-gradient(135deg, #ffffff, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.5px' }}>
                SENTINEL AI
              </h1>
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>MULTI-AGENT V2.4</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Emergency Disaster Intelligence & Coordination Platform</p>
          </div>
        </div>

        {/* Active Portal Role Indicator & Switch Button */}
        {role && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem', fontWeight: 600 }}>
              {role === 'agency' ? (
                <>
                  <Shield size={16} color="#ef4444" />
                  <span style={{ color: '#ef4444' }}>OFFICIAL: {activeAgency || 'NEMA Command'}</span>
                </>
              ) : (
                <>
                  <UserCheck size={16} color="var(--primary-cyan)" />
                  <span style={{ color: 'var(--primary-cyan)' }}>CITIZEN PORTAL ACCESS</span>
                </>
              )}
            </div>

            <button
              className="btn btn-secondary"
              style={{ padding: '6px 14px', fontSize: '0.8rem' }}
              onClick={onSwitchRole}
            >
              <LogOut size={14} />
              Switch Portal / Logout
            </button>
          </div>
        )}

        {/* Language Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            <Globe size={16} color="var(--primary-cyan)" />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: 600, outline: 'none', cursor: 'pointer' }}
            >
              <option value="english" style={{ background: '#0b0f19' }}>English</option>
              <option value="pidgin" style={{ background: '#0b0f19' }}>Nigerian Pidgin</option>
              <option value="yoruba" style={{ background: '#0b0f19' }}>Yorùbá</option>
              <option value="hausa" style={{ background: '#0b0f19' }}>Hausa</option>
            </select>
          </div>
        </div>

      </div>
    </header>
  );
}
