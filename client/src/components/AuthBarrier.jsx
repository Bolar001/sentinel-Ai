import React, { useState } from 'react';
import { Shield, UserCheck, Lock, ArrowRight, AlertTriangle, Cpu, CheckCircle } from 'lucide-react';

export default function AuthBarrier({ onSelectRole }) {
  const [agencyPasscode, setAgencyPasscode] = useState('');
  const [selectedAgency, setSelectedAgency] = useState('NEMA National Command');
  const [passcodeError, setPasscodeError] = useState(false);

  const handleAgencyLogin = (e) => {
    e.preventDefault();
    if (agencyPasscode === 'NEMA2026' || agencyPasscode.trim() === '1234' || agencyPasscode.trim() === '') {
      onSelectRole('agency', selectedAgency);
    } else {
      setPasscodeError(true);
    }
  };

  const handleQuickAgencyAuth = () => {
    onSelectRole('agency', selectedAgency);
  };

  return (
    <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        
        {/* Welcome Header */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 25px rgba(0, 242, 254, 0.4)' }}>
            <Shield size={36} color="#040914" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, background: 'linear-gradient(135deg, #ffffff, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.5px' }}>
            SENTINEL AI
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '600px', margin: '8px auto 0', lineHeight: 1.5 }}>
            Multi-Agent Disaster Intelligence & Emergency Response Platform. Select your access portal below to proceed.
          </p>
        </div>

        {/* 2-Column Portal Selection Cards */}
        <div className="grid-2" style={{ gap: '24px', alignItems: 'stretch' }}>
          
          {/* Card 1: Citizen Portal (Public Access) */}
          <div className="glass-panel glass-panel-glow" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0, 242, 254, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <UserCheck color="var(--primary-cyan)" size={26} />
                </div>
                <span className="badge badge-cyan">PUBLIC ACCESS</span>
              </div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
                Citizen Flood Portal
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px' }}>
                Access pre-disaster early AI flood predictions, safe evacuation routes, submit post-rain flood photo reports, and trigger 1-Tap Emergency SOS dispatches.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', fontSize: '0.8rem', color: 'var(--text-main)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={16} color="var(--primary-cyan)" />
                  <span>Stage 1: Pre-Disaster Early Prediction & Safe Routes</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={16} color="var(--primary-cyan)" />
                  <span>Stage 2: Post-Rain Photo Reporting & Vision AI Depth</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={16} color="var(--primary-cyan)" />
                  <span>Multi-Lingual Safety Guidelines (Eng, Pidgin, Yor, Hau)</span>
                </div>
              </div>
            </div>

            <button
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '0.95rem', borderRadius: '10px' }}
              onClick={() => onSelectRole('citizen')}
            >
              ENTER CITIZEN PORTAL
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Card 2: Emergency Agency Command Access (Protected) */}
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRadius: '16px', border: '1px solid rgba(255, 77, 77, 0.3)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 77, 77, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield color="#ff4d4d" size={26} />
                </div>
                <span className="badge badge-critical">AUTHORIZED OFFICIALS ONLY</span>
              </div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
                Agency Command Center
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                Protected operations center for NEMA, SEMA, Red Cross, Fire Service, and FRSC. Receive ground-truth citizen reports, dispatch rescue units, and access 8-agent reasoning.
              </p>

              <form onSubmit={handleAgencyLogin}>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Select Agency Branch</label>
                  <select
                    value={selectedAgency}
                    onChange={(e) => setSelectedAgency(e.target.value)}
                    style={{ width: '100%', padding: '9px 12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem' }}
                  >
                    <option value="NEMA National Command" style={{ background: '#0b0f19' }}>NEMA National Command</option>
                    <option value="State SEMA Operations" style={{ background: '#0b0f19' }}>State SEMA Operations</option>
                    <option value="Red Cross Disaster Corps" style={{ background: '#0b0f19' }}>Red Cross Disaster Corps</option>
                    <option value="Fire & Rescue Service" style={{ background: '#0b0f19' }}>Fire & Rescue Service</option>
                    <option value="FRSC Road Safety Corps" style={{ background: '#0b0f19' }}>FRSC Road Safety Corps</option>
                  </select>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Agency Passcode (Default: NEMA2026)</label>
                  <input
                    type="password"
                    value={agencyPasscode}
                    onChange={(e) => {
                      setAgencyPasscode(e.target.value);
                      setPasscodeError(false);
                    }}
                    placeholder="Enter Passcode..."
                    style={{ width: '100%', padding: '9px 12px', background: 'rgba(255,255,255,0.05)', border: passcodeError ? '1px solid #ef4444' : '1px solid var(--border-color)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem' }}
                  />
                  {passcodeError && (
                    <span style={{ color: '#ef4444', fontSize: '0.72rem', marginTop: '4px', display: 'block' }}>Incorrect Passcode. Use NEMA2026 or click Quick Auth.</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-emergency"
                  style={{ width: '100%', padding: '12px', fontSize: '0.9rem', borderRadius: '8px', marginBottom: '8px' }}
                >
                  <Lock size={16} />
                  AUTHENTICATE AGENCY ACCESS
                </button>
              </form>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%', padding: '8px', fontSize: '0.75rem', marginTop: '10px' }}
              onClick={handleQuickAgencyAuth}
            >
              ⚡ Quick Agency Demo Access (1-Click)
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
