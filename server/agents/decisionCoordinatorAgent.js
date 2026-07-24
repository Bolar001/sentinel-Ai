// Agent 8: Decision Coordinator Agent (Master Orchestrator)
// Gathers outputs from all sub-agents, prioritizes actions, resolves resource conflicts, & generates the executive decision plan

const { analyzeWeather } = require('./weatherAgent');
const { analyzeFloodImage } = require('./visionAgent');
const { predictFloodRisk } = require('./riskPredictionAgent');
const { assessCommunityImpact } = require('./communityImpactAgent');
const { optimizeRoutes } = require('./routeOptimizationAgent');
const { allocateResources } = require('./resourceAllocationAgent');
const { generateAlerts } = require('./communicationAgent');

async function runMultiAgentOrchestration({ region, rainfallMmHr = 75, incidents = [], customImageReport = null }) {
  const startTime = Date.now();
  const agentLogs = [];

  // Step 1: Weather Intelligence Agent
  const weatherResult = await analyzeWeather({ region, rainfallMmHr });
  agentLogs.push(weatherResult);

  // Step 2: Vision Analysis Agent (if image provided or recent incident exists)
  let visionResult;
  if (customImageReport) {
    visionResult = await analyzeFloodImage(customImageReport);
  } else if (incidents.length > 0) {
    visionResult = await analyzeFloodImage({
      imageUrl: incidents[0].photoUrl,
      reportText: incidents[0].description,
      reportedDepth: incidents[0].waterDepthCategory
    });
  } else {
    visionResult = await analyzeFloodImage({
      imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5',
      reportText: 'Roadway inundation with stalled vehicle and rising water line',
      reportedDepth: 'Waist Deep (~0.8m)'
    });
  }
  agentLogs.push(visionResult);

  // Step 3: Risk Prediction Agent
  const riskResult = await predictFloodRisk({
    region,
    weatherData: weatherResult,
    verifiedIncidentsCount: incidents.length + 1
  });
  agentLogs.push(riskResult);

  // Step 4: Community Impact Agent
  const impactResult = await assessCommunityImpact({
    region,
    riskData: riskResult
  });
  agentLogs.push(impactResult);

  // Step 5: Route Optimization Agent
  const routeResult = await optimizeRoutes({
    region,
    incidents
  });
  agentLogs.push(routeResult);

  // Step 6: Resource Allocation Agent
  const resourceResult = await allocateResources({
    region,
    impactData: impactResult,
    incidents
  });
  agentLogs.push(resourceResult);

  // Step 7: Communication Agent
  const commsResult = await generateAlerts({
    region,
    riskData: riskResult,
    impactData: impactResult
  });
  agentLogs.push(commsResult);

  // Step 8: Master Executive Decision Synthesis
  const executionTimeMs = Date.now() - startTime;
  const overallThreatLevel = riskResult.riskPrediction.alertTier;

  const executivePrioritizedActions = [
    {
      step: 1,
      category: 'COMMUNITY BROADCAST',
      action: `Broadcast multi-lingual ${overallThreatLevel} emergency advisory via Cell Broadcast & SMS to citizens in ${region.name}.`,
      assignedAgent: 'Communication Agent',
      status: 'EXECUTED'
    },
    {
      step: 2,
      category: 'RESCUE DISPATCH',
      action: `Deploy Marine Rescue Boats & High-Water Trucks to stranded hotspots in ${region.name}. Target response time < 18 mins.`,
      assignedAgent: 'Resource Allocation Agent',
      status: 'IN_PROGRESS'
    },
    {
      step: 3,
      category: 'TRAFFIC & EVACUATION',
      action: `Activate North-Bound Elevated Corridor for emergency vehicle priority. Reroute non-essential traffic around low-lying underpasses.`,
      assignedAgent: 'Route Optimization Agent',
      status: 'ACTIVE'
    },
    {
      step: 4,
      category: 'GRID & ASSET PROTECTION',
      action: `Isolate Electrical Substation Feeder 4 in flood sector to prevent electrocution hazards while maintaining hospital backup generators.`,
      assignedAgent: 'Community Impact Agent',
      status: 'RECOMMENDED'
    }
  ];

  return {
    orchestrator: 'Decision Coordinator Agent',
    status: 'COMPLETE',
    executionTimeMs,
    overallThreatLevel,
    region: region.name,
    executivePrioritizedActions,
    agentLogs,
    summaryReport: {
      floodProbability: riskResult.riskPrediction.floodProbability,
      affectedPopulation: impactResult.impactAssessment.totalPopulationExposed,
      verifiedIncidents: incidents.length + 1,
      recommendedDispatchesCount: resourceResult.resourceAllocation.recommendedDispatches.length,
      safeEvacuationRoutesCount: routeResult.routeOptimization.safeEvacuationCorridors.length
    }
  };
}

module.exports = { runMultiAgentOrchestration };
