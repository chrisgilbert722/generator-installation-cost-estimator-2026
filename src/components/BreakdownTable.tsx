import { GeneratorResult } from '../logic/generatorCalculations';

interface BreakdownTableProps {
    result: GeneratorResult;
}

export default function BreakdownTable({ result }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Category</th>
                        <th>Low Estimate</th>
                        <th>High Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Generator Equipment</td>
                        <td>{formatCurrency(result.equipmentLow)}</td>
                        <td>{formatCurrency(result.equipmentHigh)}</td>
                    </tr>
                    <tr>
                        <td>Transfer Switch</td>
                        <td>{formatCurrency(result.transferSwitchLow)}</td>
                        <td>{formatCurrency(result.transferSwitchHigh)}</td>
                    </tr>
                    <tr>
                        <td>Installation Labor</td>
                        <td>{formatCurrency(result.laborLow)}</td>
                        <td>{formatCurrency(result.laborHigh)}</td>
                    </tr>
                    {(result.fuelHookupLow > 0 || result.fuelHookupHigh > 0) && (
                        <tr>
                            <td>Fuel Hookup</td>
                            <td>{formatCurrency(result.fuelHookupLow)}</td>
                            <td>{formatCurrency(result.fuelHookupHigh)}</td>
                        </tr>
                    )}
                    {(result.panelUpgradeLow > 0 || result.panelUpgradeHigh > 0) && (
                        <tr>
                            <td>Panel Upgrade</td>
                            <td>{formatCurrency(result.panelUpgradeLow)}</td>
                            <td>{formatCurrency(result.panelUpgradeHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Estimated Cost</td>
                        <td>{formatCurrency(result.totalLow)}</td>
                        <td>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
