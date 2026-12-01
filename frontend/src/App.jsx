
import { useState } from "react";
import {
  Sun, LayoutDashboard, Building2, PanelsTopLeft,
  CloudSun, Settings2, Leaf, Wallet, FileText,
  MapPin, Zap, Activity, Menu
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import "./App.css";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Building Setup", icon: Building2 },
  { name: "Solar Design", icon: PanelsTopLeft },
  { name: "Climate Analysis", icon: CloudSun },
  { name: "Optimization", icon: Settings2 },
  { name: "Carbon Impact", icon: Leaf },
  { name: "Financial Analysis", icon: Wallet },
  { name: "Reports", icon: FileText }
];

const monthlyProfile = [
  { month: "Jan", weight: 111 },
  { month: "Feb", weight: 115 },
  { month: "Mar", weight: 143 },
  { month: "Apr", weight: 150 },
  { month: "May", weight: 137 },
  { month: "Jun", weight: 103 },
  { month: "Jul", weight: 93 },
  { month: "Aug", weight: 86 },
  { month: "Sep", weight: 96 },
  { month: "Oct", weight: 106 },
  { month: "Nov", weight: 109 },
  { month: "Dec", weight: 101 }
];

function Metric({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="glass metric">
      <div className="metric-top">
        <span>{title}</span>
        <div className="metric-icon"><Icon size={20} /></div>
      </div>
      <h2>{value}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

function Field({ label, value, onChange, min, max, step, unit }) {
  return (
    <div className="field">
      <label>
        <span>{label}</span>
        <span className="field-value">{value} {unit}</span>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </label>
      <div className="range-labels">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const [itLoad, setItLoad] = useState(1000);
  const [pue, setPue] = useState(1.5);
  const [roofArea, setRoofArea] = useState(6500);
  const [usableRoof, setUsableRoof] = useState(70);
  const [panelEfficiency, setPanelEfficiency] = useState(22);

  const facilityLoad = itLoad * pue;
  const annualDemand = facilityLoad * 8760;
  const availableArea = roofArea * usableRoof / 100;

  // Preliminary assumptions, not a validated PV model.
  const panelArea = 2.6;
  const panelCount = Math.floor(availableArea / panelArea);
  const panelPower = panelArea * panelEfficiency / 100;
  const capacity = panelCount * panelPower;
  const annualYield = capacity * 1350;
  const energyOffset = annualYield / annualDemand * 100;

  const totalWeight = monthlyProfile.reduce(
    (sum, item) => sum + item.weight, 0
  );

  const monthlyData = monthlyProfile.map((item) => ({
    month: item.month,
    generation: Math.round(
      annualYield * item.weight / totalWeight / 1000
    )
  }));

  function selectPage(name) {
    setPage(name);
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar glass ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Sun size={30} /></div>
          <div>
            <h1>SOLARIS</h1>
            <p>SOLAR INTELLIGENCE</p>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${page === name ? "active" : ""}`}
              onClick={() => selectPage(name)}
            >
              <Icon size={19} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" />
          Research Prototype v0.1
          <p>Metro Manila, Philippines</p>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="menu-button"
              aria-label="Open navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={23} />
            </button>
            SOLARIS / {page}
          </div>
          <div className="location">
            <MapPin size={16} /> Metro Manila, PH
          </div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">ENERGY FEASIBILITY PLATFORM</p>
            <h1>{page === "Overview" ? "Energy overview" : page}</h1>
            <p>
              Rooftop photovoltaic simulation for
              Metro Manila data centers.
            </p>
          </div>
          <div className="prototype-badge">
            <span className="status-dot" /> Preliminary model
          </div>
        </section>

        {page === "Overview" && (
          <>
            <section className="metrics-grid">
              <Metric
                title="Facility demand"
                value={`${(facilityLoad / 1000).toFixed(2)} MW`}
                subtitle="IT load multiplied by PUE"
                icon={Zap}
              />
              <Metric
                title="Annual consumption"
                value={`${(annualDemand / 1e6).toFixed(2)} GWh`}
                subtitle="Continuous 24/7 operation"
                icon={Activity}
              />
              <Metric
                title="Estimated PV capacity"
                value={`${capacity.toFixed(1)} kWp`}
                subtitle={`${panelCount.toLocaleString()} solar panels`}
                icon={Sun}
              />
              <Metric
                title="Potential energy offset"
                value={`${energyOffset.toFixed(2)}%`}
                subtitle="Before hourly energy matching"
                icon={Leaf}
              />
            </section>

            <div className="overview-grid">
              <section className="glass chart-card">
                <h2>Seasonal solar generation</h2>
                <p className="muted">
                  Illustrative monthly output in MWh
                </p>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#dce7de"
                      />
                      <XAxis dataKey="month" fontSize={11} />
                      <YAxis fontSize={11} width={42} />
                      <Tooltip
                        formatter={(value) => [
                          `${value} MWh`, "Generation"
                        ]}
                      />
                      <Bar
                        dataKey="generation"
                        fill="#508365"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="glass summary-card">
                <h2>System configuration</h2>
                <div className="summary-row">
                  <span>IT load</span><strong>{itLoad} kW</strong>
                </div>
                <div className="summary-row">
                  <span>PUE</span><strong>{pue.toFixed(2)}</strong>
                </div>
                <div className="summary-row">
                  <span>Roof area</span><strong>{roofArea.toLocaleString()} m²</strong>
                </div>
                <div className="summary-row">
                  <span>Usable roof</span><strong>{usableRoof}%</strong>
                </div>
                <div className="summary-row">
                  <span>Panel efficiency</span><strong>{panelEfficiency}%</strong>
                </div>
                <button
                  className="primary-button"
                  onClick={() => selectPage("Building Setup")}
                >
                  Edit configuration
                </button>
              </section>
            </div>

            <section className="glass interpretation">
              <div className="metric-icon"><Leaf size={22} /></div>
              <div>
                <h2>Preliminary interpretation</h2>
                <p>
                  The facility requires approximately{" "}
                  {(annualDemand / 1e6).toFixed(2)} GWh annually.
                  Under the current simplified assumptions, its
                  rooftop PV system could generate{" "}
                  {(annualYield / 1e6).toFixed(2)} GWh per year,
                  equivalent to {energyOffset.toFixed(2)}% of
                  annual electricity demand before hourly matching.
                  Actual grid savings will depend on weather,
                  shading, system losses and self-consumption.
                </p>
              </div>
            </section>
          </>
        )}

        {page === "Building Setup" && (
          <div className="overview-grid">
            <section className="glass panel">
              <h2>Building specifications</h2>
              <p className="muted">Configure the facility baseline.</p>

              <Field
                label="IT server load"
                value={itLoad}
                onChange={setItLoad}
                min={100} max={3000} step={100} unit="kW"
              />
              <Field
                label="Power Usage Effectiveness (PUE)"
                value={pue}
                onChange={setPue}
                min={1} max={2.5} step={0.05} unit=""
              />
              <Field
                label="Total roof area"
                value={roofArea}
                onChange={setRoofArea}
                min={500} max={20000} step={100} unit="m²"
              />
              <Field
                label="Usable roof percentage"
                value={usableRoof}
                onChange={setUsableRoof}
                min={10} max={100} step={5} unit="%"
              />
            </section>

            <section className="glass panel">
              <h2>Calculated building demand</h2>
              <div className="result-value">
                {(facilityLoad / 1000).toFixed(2)} MW
              </div>
              <p>Total continuous facility load</p>
              <div className="summary-row">
                <span>Server consumption</span>
                <strong>{itLoad} kW</strong>
              </div>
              <div className="summary-row">
                <span>Supporting infrastructure</span>
                <strong>{(facilityLoad - itLoad).toFixed(0)} kW</strong>
              </div>
              <div className="summary-row">
                <span>Annual demand</span>
                <strong>{(annualDemand / 1e6).toFixed(2)} GWh</strong>
              </div>
              <div className="summary-row">
                <span>Available roof</span>
                <strong>{availableArea.toLocaleString()} m²</strong>
              </div>
              <button
                className="primary-button"
                onClick={() => selectPage("Overview")}
              >
                View updated results
              </button>
            </section>
          </div>
        )}

        {page === "Solar Design" && (
          <div className="overview-grid">
            <section className="glass panel">
              <h2>Photovoltaic specifications</h2>
              <Field
                label="Panel efficiency"
                value={panelEfficiency}
                onChange={setPanelEfficiency}
                min={15} max={25} step={0.5} unit="%"
              />
              <div className="summary-row">
                <span>Assumed panel area</span>
                <strong>{panelArea} m²</strong>
              </div>
              <div className="summary-row">
                <span>Rated panel power</span>
                <strong>{(panelPower * 1000).toFixed(0)} W</strong>
              </div>
              <p className="muted">
                Row spacing, tilt, orientation and shading
                will be integrated in the engineering model.
              </p>
            </section>
            <section className="glass panel">
              <h2>Preliminary solar capacity</h2>
              <div className="result-value">
                {capacity.toFixed(1)} kWp
              </div>
              <div className="summary-row">
                <span>Estimated panel count</span>
                <strong>{panelCount.toLocaleString()}</strong>
              </div>
              <div className="summary-row">
                <span>Annual generation</span>
                <strong>{(annualYield / 1e6).toFixed(2)} GWh</strong>
              </div>
            </section>
          </div>
        )}

        {!["Overview", "Building Setup", "Solar Design"].includes(page) && (
          <section className="glass panel pending-module">
            <Sun size={42} />
            <h2>{page}</h2>
            <p>
              This module is not yet connected to the
              simulation engine.
            </p>
            <button
              className="primary-button"
              onClick={() => selectPage("Overview")}
            >
              Return to overview
            </button>
          </section>
        )}

        <footer>
          SOLARIS · Research prototype · Illustrative PV assumptions.
          Not a validated engineering assessment.
        </footer>
      </main>
    </div>
  );
}
