export interface GeneratorInput {
    generatorType: 'portable' | 'inverter' | 'standby';
    capacity: 'small' | 'medium' | 'large';
    fuelType: 'gasoline' | 'natural-gas' | 'propane' | 'diesel';
    transferSwitch: 'manual' | 'automatic';
    installComplexity: 'basic' | 'moderate' | 'complex';
    panelUpgrade: boolean;
    permit: 'not-required' | 'required';
    region: 'low' | 'average' | 'high';
}

export interface GeneratorResult {
    totalLow: number;
    totalHigh: number;
    equipmentLow: number;
    equipmentHigh: number;
    laborLow: number;
    laborHigh: number;
    transferSwitchLow: number;
    transferSwitchHigh: number;
    fuelHookupLow: number;
    fuelHookupHigh: number;
    panelUpgradeLow: number;
    panelUpgradeHigh: number;
    generatorTypeLabel: string;
    installTimeline: string;
}

export function calculateGeneratorCost(input: GeneratorInput): GeneratorResult {
    // Base generator costs by type
    const generatorCosts: Record<string, { low: number; high: number; label: string }> = {
        'portable': { low: 500, high: 2000, label: 'Portable Generator' },
        'inverter': { low: 1000, high: 4000, label: 'Inverter Generator' },
        'standby': { low: 3500, high: 12000, label: 'Standby Whole-House Generator' }
    };

    // Capacity multiplier
    const capacityMultipliers: Record<string, number> = {
        'small': 1.0,
        'medium': 1.25,
        'large': 1.5
    };

    // Transfer switch costs
    const transferSwitchCosts: Record<string, { low: number; high: number }> = {
        'manual': { low: 300, high: 1000 },
        'automatic': { low: 1200, high: 3500 }
    };

    // Installation labor costs
    const laborCosts: Record<string, { low: number; high: number; timeline: string }> = {
        'basic': { low: 1000, high: 2500, timeline: '1 day' },
        'moderate': { low: 2500, high: 5000, timeline: '1–2 days' },
        'complex': { low: 4000, high: 8000, timeline: '2–3 days' }
    };

    // Fuel hookup costs
    const fuelHookupCosts: Record<string, { low: number; high: number }> = {
        'gasoline': { low: 0, high: 0 },
        'natural-gas': { low: 500, high: 3000 },
        'propane': { low: 500, high: 3000 },
        'diesel': { low: 1000, high: 4000 }
    };

    // Panel upgrade costs
    const panelUpgradeCosts = { low: 1000, high: 4000 };

    // Permit costs
    const permitCosts: Record<string, { low: number; high: number }> = {
        'not-required': { low: 0, high: 300 },
        'required': { low: 200, high: 1500 }
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 1.0,
        'average': 1.15,
        'high': 1.30
    };

    const generator = generatorCosts[input.generatorType];
    const capacityMult = capacityMultipliers[input.capacity];
    const transferSwitch = transferSwitchCosts[input.transferSwitch];
    const labor = laborCosts[input.installComplexity];
    const fuelHookup = fuelHookupCosts[input.fuelType];
    const permit = permitCosts[input.permit];
    const regionMult = regionMultipliers[input.region];

    // Calculate equipment with capacity multiplier
    const equipmentLow = Math.round(generator.low * capacityMult);
    const equipmentHigh = Math.round(generator.high * capacityMult);

    // Transfer switch
    const transferSwitchLow = transferSwitch.low;
    const transferSwitchHigh = transferSwitch.high;

    // Labor
    const laborLow = labor.low;
    const laborHigh = labor.high;

    // Fuel hookup
    const fuelHookupLow = fuelHookup.low;
    const fuelHookupHigh = fuelHookup.high;

    // Panel upgrade (if needed)
    const panelUpgradeLow = input.panelUpgrade ? panelUpgradeCosts.low : 0;
    const panelUpgradeHigh = input.panelUpgrade ? panelUpgradeCosts.high : 0;

    // Subtotal before region
    const subtotalLow = equipmentLow + transferSwitchLow + laborLow + fuelHookupLow + panelUpgradeLow + permit.low;
    const subtotalHigh = equipmentHigh + transferSwitchHigh + laborHigh + fuelHookupHigh + panelUpgradeHigh + permit.high;

    // Apply region multiplier
    const totalLow = Math.round(subtotalLow * regionMult);
    const totalHigh = Math.round(subtotalHigh * regionMult);

    return {
        totalLow,
        totalHigh,
        equipmentLow: Math.round(equipmentLow * regionMult),
        equipmentHigh: Math.round(equipmentHigh * regionMult),
        laborLow: Math.round(laborLow * regionMult),
        laborHigh: Math.round(laborHigh * regionMult),
        transferSwitchLow: Math.round(transferSwitchLow * regionMult),
        transferSwitchHigh: Math.round(transferSwitchHigh * regionMult),
        fuelHookupLow: Math.round(fuelHookupLow * regionMult),
        fuelHookupHigh: Math.round(fuelHookupHigh * regionMult),
        panelUpgradeLow: Math.round(panelUpgradeLow * regionMult),
        panelUpgradeHigh: Math.round(panelUpgradeHigh * regionMult),
        generatorTypeLabel: generator.label,
        installTimeline: labor.timeline
    };
}
