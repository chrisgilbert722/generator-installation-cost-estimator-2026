import { GeneratorInput } from '../logic/generatorCalculations';

interface InputCardProps {
    values: GeneratorInput;
    onChange: (values: GeneratorInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="generatorType">Generator Type</label>
                    <select
                        id="generatorType"
                        value={values.generatorType}
                        onChange={(e) => onChange({ ...values, generatorType: e.target.value as GeneratorInput['generatorType'] })}
                    >
                        <option value="portable">Portable Generator</option>
                        <option value="inverter">Inverter Generator</option>
                        <option value="standby">Standby Whole-House Generator</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="capacity">Generator Capacity</label>
                    <select
                        id="capacity"
                        value={values.capacity}
                        onChange={(e) => onChange({ ...values, capacity: e.target.value as GeneratorInput['capacity'] })}
                    >
                        <option value="small">Small (5–8 kW)</option>
                        <option value="medium">Medium (10–16 kW)</option>
                        <option value="large">Large (18–26+ kW)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="fuelType">Fuel Type</label>
                    <select
                        id="fuelType"
                        value={values.fuelType}
                        onChange={(e) => onChange({ ...values, fuelType: e.target.value as GeneratorInput['fuelType'] })}
                    >
                        <option value="gasoline">Gasoline</option>
                        <option value="natural-gas">Natural Gas</option>
                        <option value="propane">Propane (LP)</option>
                        <option value="diesel">Diesel</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="transferSwitch">Transfer Switch Type</label>
                    <select
                        id="transferSwitch"
                        value={values.transferSwitch}
                        onChange={(e) => onChange({ ...values, transferSwitch: e.target.value as GeneratorInput['transferSwitch'] })}
                    >
                        <option value="manual">Manual Transfer Switch</option>
                        <option value="automatic">Automatic Transfer Switch</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="installComplexity">Installation Complexity</label>
                    <select
                        id="installComplexity"
                        value={values.installComplexity}
                        onChange={(e) => onChange({ ...values, installComplexity: e.target.value as GeneratorInput['installComplexity'] })}
                    >
                        <option value="basic">Basic (Existing Gas/Electric Nearby)</option>
                        <option value="moderate">Moderate</option>
                        <option value="complex">Complex (Trenching, Long Runs)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="panelUpgrade">Electrical Panel Upgrade Needed</label>
                    <select
                        id="panelUpgrade"
                        value={values.panelUpgrade ? 'yes' : 'no'}
                        onChange={(e) => onChange({ ...values, panelUpgrade: e.target.value === 'yes' })}
                    >
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="permit">Permit / Inspection</label>
                    <select
                        id="permit"
                        value={values.permit}
                        onChange={(e) => onChange({ ...values, permit: e.target.value as GeneratorInput['permit'] })}
                    >
                        <option value="not-required">Not Required / Unknown</option>
                        <option value="required">Required</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="region">Region / Labor Cost</label>
                    <select
                        id="region"
                        value={values.region}
                        onChange={(e) => onChange({ ...values, region: e.target.value as GeneratorInput['region'] })}
                    >
                        <option value="low">Low Cost Area</option>
                        <option value="average">Average Cost Area</option>
                        <option value="high">High Cost Area</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
