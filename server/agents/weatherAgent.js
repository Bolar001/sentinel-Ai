// Agent 1: Weather Intelligence Agent
// Collects rainfall intensity, storm trajectories, river discharge metrics, and tide forecasts

async function analyzeWeather({ region, rainfallMmHr = 65, stormSeverity = 'High' }) {
  const isHeavyRain = rainfallMmHr > 45;
  const isExtremeRain = rainfallMmHr > 80;

  const stormTrack = stormSeverity === 'Extreme' ? 'Category 3 Tropical Surge (Moving South-East at 22km/h)' 
                   : 'Convective Squall Line (High Intensity Cell)';

  const riverDischarge = region.id.includes('confluence') || region.id.includes('basin')
    ? (2450 + rainfallMmHr * 18).toFixed(0) + ' m³/s (Above Danger Threshold)'
    : 'Not Applicable (Coastal Runoff Dominant)';

  const tidalSurgeMeters = region.id.includes('coastal') || region.id.includes('lekki')
    ? (0.8 + (rainfallMmHr / 100)).toFixed(2) + 'm above mean high water'
    : '0.0m';

  const riskScore = Math.min(100, Math.round(rainfallMmHr * 1.1 + (stormSeverity === 'Extreme' ? 25 : 15)));

  return {
    agentName: 'Weather Intelligence Agent',
    status: 'ACTIVE',
    timestamp: new Date().toISOString(),
    weatherMetrics: {
      rainfallIntensity: `${rainfallMmHr} mm/hr`,
      rainfallCategory: isExtremeRain ? 'TORRENTIAL FLASHOVER' : isHeavyRain ? 'HEAVY RAINFALL' : 'MODERATE SHOWER',
      stormTrack,
      riverDischarge,
      tidalSurgeMeters,
      riskScore,
      shortTermOutlook: isHeavyRain ? 'Rainfall expected to persist for next 3-5 hours. Flash flooding imminent.' : 'Rainfall subsiding within 1 hour.'
    },
    findingsSummary: `Detected precipitation rate of ${rainfallMmHr} mm/hr in ${region.name}. Flood risk score calculated at ${riskScore}/100.`
  };
}

module.exports = { analyzeWeather };
