import "./App.css";
import { useState } from "react";

function App() {
  const [systemName, setSystemName] = useState("");
  const [panelWatts, setPanelWatts] = useState("");
  const [peakSunHours, setPeakSunHours] = useState("");
  const [systemEfficiency, setSystemEfficiency] = useState("");
  const [batteryVoltage, setBatteryVoltage] = useState("");
  const [batteryCapacityAh, setBatteryCapacityAh] = useState("");
  const [batteryChemistry, setBatteryChemistry] = useState("");
  const [savedSystem, setSavedSystem] = useState<{
    id: string;
    name?: string;
    panelWatts?: number;
    peakSunHours?: number;
    systemEfficiency?: number;
    batteryVoltage?: number;
    batteryCapacityAh?: number;
    batteryChemistry?: string;
  } | null>(null);

  const handleSubmit = async () => {
    const systemData = {
      name: systemName,
      panelWatts: Number(panelWatts),
      peakSunHours: Number(peakSunHours),
      systemEfficiency: Number(systemEfficiency),
      batteryVoltage: Number(batteryVoltage),
      batteryCapacityAh: Number(batteryCapacityAh),
      batteryChemistry,
    };

    console.log(systemData);

    try {
      const response = await fetch("http://localhost:3000/systems", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(systemData),
      });
      const result = await response.json();
      setSavedSystem(result);
      console.log(result);
    } catch (error) {
      console.error("Error saving configuration:", error);
    }
  };

  return (
  <div className="app">
    {/* Navigation */}
    <header className="navbar">
      <div className="logo">
        Solar<span>Budgeter</span>
      </div>

      <nav>
        <a href="#dashboard">Dashboard</a>
        <a href="#configuration">Configuration</a>
        <a href="#budget">Budget</a>
      </nav>
    </header>

    {/* Main dashboard */}
    <main id="dashboard" className="dashboard">
      {/* Welcome section */}
      <section className="welcome">
        <p className="eyebrow">CLEAN ENERGY, SMARTER PLANNING</p>

        <h1>Plan your energy future.</h1>

        <p className="description">
          Design your solar system, calculate your energy requirements and
          estimate your budget.
        </p>
      </section>

      <section className="configuration-form">
        <div className="section-heading">
          <p className="eyebrow">STEP 01</p>
          <h2>Configure your solar system</h2>
          <p>Enter your system specifications below.</p>
        </div>

        <form>
          <div className="form-grid">
            <div className="form-group">
              <label>System Name</label>
              <input
                type="text"
                placeholder="e.g. Home Solar System"
                value={systemName}
                onChange={(e) => setSystemName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Panel Wattage (W)</label>
              <input
                type="number"
                placeholder="e.g. 400"
                value={panelWatts}
                onChange={(e) => setPanelWatts(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Peak Sun Hours</label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 5"
                value={peakSunHours}
                onChange={(e) => setPeakSunHours(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>System Efficiency (%)</label>
              <input
                type="number"
                placeholder="e.g. 85"
                value={systemEfficiency}
                onChange={(e) => setSystemEfficiency(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Battery Voltage (V)</label>
              <input
                type="number"
                placeholder="e.g. 12"
                value={batteryVoltage}
                onChange={(e) => setBatteryVoltage(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Battery Capacity (Ah)</label>
              <input
                type="number"
                placeholder="e.g. 200"
                value={batteryCapacityAh}
                onChange={(e) => setBatteryCapacityAh(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Battery Chemistry</label>
              <select
                value={batteryChemistry}
                onChange={(e) => setBatteryChemistry(e.target.value)}
              >
                <option value="">Select battery chemistry</option>
                <option value="LEAD_ACID">Lead Acid</option>
                <option value="LIFEPO4">Lithium (LiFePO4)</option>
              </select>
            </div>
          </div>

          <button type="button" onClick={handleSubmit}>
            Save Configuration
          </button>
          {savedSystem && (
            <p role="status">
              Configuration saved: {savedSystem.name ?? systemName}
            </p>
          )}
        </form>
      </section>
{savedSystem && (
  <section className="saved-configuration">
    <h2>Saved Solar Configuration</h2>

    <p>System Name: {savedSystem.name}</p>
    <p>Panel Wattage: {savedSystem.panelWatts} W</p>
    <p>Peak Sun Hours: {savedSystem.peakSunHours}</p>
    <p>System Efficiency: {savedSystem.systemEfficiency}%</p>
    <p>Battery Voltage: {savedSystem.batteryVoltage} V</p>
    <p>Battery Capacity: {savedSystem.batteryCapacityAh} Ah</p>
    <p>Battery Chemistry: {savedSystem.batteryChemistry}</p>
  </section>
)}
      {/* Main actions */}
      <section className="features">
        <div id="configuration" className="feature-card">
          <h2>Solar Configuration</h2>
          <p>
            Set up your solar system specifications and energy requirements.
          </p>
          <button type="button">Configure System</button>
        </div>

        <div className="feature-card">
          <h2>Appliance Management</h2>
          <p>Add appliances and calculate your daily energy consumption.</p>
          <button type="button">Add Appliances</button>
        </div>

        <div id="budget" className="feature-card">
          <h2>Budget Estimate</h2>
          <p>Review your estimated solar system requirements and costs.</p>
          <button type="button">View Budget</button>
        </div>
      </section>
    </main>
  </div>
);
}

export default App;
