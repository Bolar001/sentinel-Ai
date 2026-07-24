// Agent 6: Resource Allocation Agent
// Recommends deployment of rescue teams, boats, ambulances, relief supplies, & shelter capacity matching

async function allocateResources({ region, impactData, incidents = [] }) {
  const shelters = region.shelters || [];
  const units = region.emergencyUnits || [];

  const criticalIncidentsCount = incidents.filter(i => i.priority === 'Critical' || i.severityIndex > 75).length || 1;

  // Asset Matching Logic
  const requiredBoats = Math.max(2, criticalIncidentsCount * 2);
  const requiredAmbulances = Math.max(3, criticalIncidentsCount * 3);
  const requiredHighWaterTrucks = Math.max(2, Math.round(criticalIncidentsCount * 1.5));
  const requiredReliefPacks = Math.max(500, Math.round((parseInt(impactData.impactAssessment.estimatedDisplacedCitizens.replace(/,/g, '')) || 800) * 0.8));

  const recommendedDispatches = [
    {
      unitId: 'unit-dispatch-01',
      unitName: units[0]?.agency || 'LASEMA / SEMA Emergency Marine Unit',
      assignedTask: 'Deploy 4x Inflatable Rescue Boats to high-water stranded residential points.',
      targetLocation: incidents[0]?.locationName || 'High-Risk Flood Radius',
      priority: 'URGENT - IMMEDIATE DISPATCH'
    },
    {
      unitId: 'unit-dispatch-02',
      unitName: units[1]?.agency || 'Red Cross Medical Evacuation Squad',
      assignedTask: 'Setup Triage Post at Elevated Highway Corridor & dispatch 3x Ambulances.',
      targetLocation: 'Evacuation Waypoint 1',
      priority: 'HIGH'
    }
  ];

  const shelterAllocationMatrix = shelters.map(s => {
    const availableCap = s.capacity - s.occupied;
    return {
      shelterId: s.id,
      name: s.name,
      totalCapacity: s.capacity,
      currentOccupancy: s.occupied,
      remainingSlots: availableCap,
      recommendedIncomingCount: Math.min(availableCap, Math.round(requiredReliefPacks * 0.4)),
      suppliesStatus: s.supplies
    };
  });

  return {
    agentName: 'Resource Allocation Agent',
    status: 'ACTIVE',
    timestamp: new Date().toISOString(),
    resourceAllocation: {
      recommendedDispatches,
      assetRequirementsSummary: {
        inflatableBoats: requiredBoats,
        medicalAmbulances: requiredAmbulances,
        highWaterTrucks: requiredHighWaterTrucks,
        reliefFoodAndHygienePacks: requiredReliefPacks.toLocaleString()
      },
      shelterAllocationMatrix
    },
    findingsSummary: `Generated resource dispatch plan: ${requiredBoats} Marine Rescue Boats, ${requiredAmbulances} Ambulances, and allocated space across ${shelters.length} emergency shelters.`
  };
}

module.exports = { allocateResources };
