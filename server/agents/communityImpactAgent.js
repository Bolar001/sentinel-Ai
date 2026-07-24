// Agent 4: Community Impact Agent
// Estimates affected population, schools, hospitals, markets, power grids, and critical infrastructure at risk

async function assessCommunityImpact({ region, riskData }) {
  const probabilityNum = parseInt(riskData.riskPrediction.floodProbability) || 75;
  const radiusKm = parseFloat(riskData.riskPrediction.predictedExpansionRadius) || 2.5;

  const estimatedAffectedPopulation = Math.round(radiusKm * 8500 * (probabilityNum / 100));
  const estimatedDisplaced = Math.round(estimatedAffectedPopulation * 0.35);

  const atRiskHospitals = region.criticalAssets.filter(a => a.type === 'hospital');
  const atRiskSchools = region.criticalAssets.filter(a => a.type === 'school');
  const atRiskMarkets = region.criticalAssets.filter(a => a.type === 'market');
  const blockedRoads = region.criticalAssets.filter(a => a.type === 'road');

  return {
    agentName: 'Community Impact Agent',
    status: 'ACTIVE',
    timestamp: new Date().toISOString(),
    impactAssessment: {
      totalPopulationExposed: estimatedAffectedPopulation.toLocaleString(),
      estimatedDisplacedCitizens: estimatedDisplaced.toLocaleString(),
      criticalInfrastructureAlerts: [
        { asset: `${atRiskHospitals.length} Regional Hospitals`, status: 'Emergency Power Backup Required & Ambulance Rerouting' },
        { asset: `${atRiskSchools.length} Schools / Educational Hubs`, status: 'Immediate Class Suspension & Evacuation Priority' },
        { asset: `${atRiskMarkets.length} Commercial Markets`, status: 'Inundation Risk / Economic Distress' },
        { asset: 'Electrical Substation Feeder 4', status: 'Pre-emptive De-energization Recommended to Prevent Electrocution' }
      ],
      highVulnerabilityGroups: {
        childrenAndStudents: Math.round(estimatedAffectedPopulation * 0.22).toLocaleString(),
        elderlyAndMobilityImpaired: Math.round(estimatedAffectedPopulation * 0.12).toLocaleString()
      }
    },
    findingsSummary: `Estimated ${estimatedAffectedPopulation.toLocaleString()} citizens exposed to flood risk in ${region.name}. ${estimatedDisplaced.toLocaleString()} predicted to require temporary shelter.`
  };
}

module.exports = { assessCommunityImpact };
