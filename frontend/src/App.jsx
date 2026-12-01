
import { useState, useEffect, useRef } from "react";
import {
  Sun,
  LayoutDashboard,
  Building2,
  CloudSun,
  Settings2,
  Leaf,
  Wallet,
  FileText,
  MapPin,
  Zap,
  Activity,
  X,
  ArrowRight,
  Info,
  BarChart3,
  Grid2X2,
  Download,
  Layers
} from "lucide-react";

import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "./App.css";

/* =========================================
   NAVIGATION
========================================= */

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Building Setup", icon: Building2 },
  { name: "Solar Design", icon: Sun },
  { name: "Climate Analysis", icon: CloudSun },
  { name: "Optimization", icon: Settings2 },
  { name: "Carbon Impact", icon: Leaf },
  { name: "Financial Analysis", icon: Wallet },
  { name: "Reports", icon: FileText }
];

/* =========================================
   ILLUSTRATIVE MONTHLY SOLAR PROFILE
========================================= */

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

const format = (number, decimals = 0) =>
  Number(number).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });

/* =========================================
   REUSABLE COMPONENTS
========================================= */

function Metric({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "teal"
}) {
  return (
    <article className={`metric metric-${color}`}>
      <div className="metric-information">
        <span className="metric-label">{title}</span>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="metric-icon">
        <Icon size={21} />
      </div>
    </article>
  );
}

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = ""
}) {
  return (
    <div className="field">
      <label>
        <div className="field-heading">
          <span>{label}</span>

          <strong className="field-value">
            {format(value, step < 1 ? 2 : 0)} {unit}
          </strong>
        </div>

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) =>
            onChange(Number(event.target.value))
          }
        />
      </label>

      <div className="range-labels">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="summary-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Panel({
  title,
  description,
  icon: Icon,
  children,
  className = ""
}) {
  return (
    <section className={`glass panel ${className}`}>

      <div className="panel-heading">
        <div>
          <h2>{title}</h2>

          {description && (
            <p>{description}</p>
          )}
        </div>

        {Icon && (
          <div className="panel-icon">
            <Icon size={19} />
          </div>
        )}
      </div>

      <div className="panel-body">
        {children}
      </div>

    </section>
  );
}

function ActionButton({ children, onClick, icon: Icon }) {
  return (
    <button
      className="primary-button"
      onClick={onClick}
      type="button"
    >
      {Icon && <Icon size={16} />}
      {children}
      <ArrowRight size={15} className="button-arrow" />
    </button>
  );
}

/* =========================================
   SOLAR GENERATION CHART
========================================= */

function SolarChart({ data }) {
  return (
    <div className="chart-wrapper">

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 8,
              left: 0,
              bottom: 5
            }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#d5e0e7"
            />

            <XAxis
              dataKey="month"
              tick={{ fill: "#687386", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={0}
            />

            <YAxis
              width={40}
              tick={{ fill: "#687386", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              formatter={(value) => [
                `${format(value, 2)} MWh`,
                "Solar generation"
              ]}
              cursor={{
                fill: "rgba(52,117,114,0.08)"
              }}
              contentStyle={{
                background: "#f8fafc",
                border: "1px solid #d5e0e7",
                borderRadius: "12px",
                color: "#1c2535"
              }}
            />

            <Bar
              dataKey="generation"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
              isAnimationActive={false}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.month}
                  fill={
                    index >= 2 && index <= 4
                      ? "#C98432"
                      : index >= 5 && index <= 8
                      ? "#8EACBF"
                      : "#347572"
                  }
                />
              ))}
            </Bar>

          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-dot teal-dot" />
          Other months
        </span>

        <span>
          <i className="legend-dot amber-dot" />
          Mar–May
        </span>

        <span>
          <i className="legend-dot blue-dot" />
          Jun–Sep
        </span>
      </div>

    </div>
  );
}

/* =========================================
   INTERPRETATION MODAL
========================================= */

function Modal({ title, children, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="details-modal"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      aria-labelledby="modal-title"
    >
      <div className="modal-inner">

        <div className="modal-header">
          <div>
            <p className="eyebrow">SOLARIS ANALYSIS</p>
            <h2 id="modal-title">{title}</h2>
          </div>

          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close"
            autoFocus
          >
            <X size={21} />
          </button>
        </div>

        <div className="modal-body">
          {children}
        </div>

        <button
          className="primary-button"
          onClick={onClose}
        >
          Return to workspace
        </button>

      </div>
    </dialog>
  );
}

/* =========================================
   MAIN SOLARIS APPLICATION
========================================= */

export default function App() {

  /* Navigation states */

  const [page, setPage] = useState("Overview");

  const [overviewTab, setOverviewTab] =
    useState("chart");

  const [mobileColumn, setMobileColumn] =
    useState("left");

  const [modal, setModal] = useState(null);

  /* Building configuration */

  const [itLoad, setItLoad] = useState(1000);

  const [pue, setPue] = useState(1.5);

  const [roofArea, setRoofArea] = useState(6500);

  const [usableRoof, setUsableRoof] = useState(70);

  const [panelEfficiency, setPanelEfficiency] =
    useState(22);

  /* =========================================
     PRELIMINARY CALCULATION ENGINE
  ========================================= */

  const facilityLoad = itLoad * pue;

  const annualDemand = facilityLoad * 8760;

  const dailyDemand = facilityLoad * 24;

  const infrastructureLoad = facilityLoad - itLoad;

  const availableArea = roofArea * usableRoof / 100;

  // Assumed panel surface area in square meters.
  const panelArea = 2.6;

  // Preliminary packing model; excludes row spacing.
  const panelCount = Math.floor(
    availableArea / panelArea
  );

  // Rated power at standard test conditions, in kWp.
  const panelPower =
    panelArea * panelEfficiency / 100;

  const capacity = panelCount * panelPower;

  // Assumed annual specific yield.
  const specificYield = 1350;

  const annualYield = capacity * specificYield;

  const energyOffset =
    annualYield / annualDemand * 100;

  const totalWeight = monthlyProfile.reduce(
    (sum, item) => sum + item.weight,
    0
  );

  const monthlyData = monthlyProfile.map(
    (item) => ({
      month: item.month,
      generation:
        annualYield *
        item.weight /
        totalWeight /
        1000
    })
  );

  /* =========================================
     FUNCTIONS
  ========================================= */

  function selectPage(name) {
    setPage(name);
    setMobileColumn("left");
    setModal(null);
  }

  function resetConfiguration() {
    setItLoad(1000);
    setPue(1.5);
    setRoofArea(6500);
    setUsableRoof(70);
    setPanelEfficiency(22);
  }

  function downloadCSV() {
    const rows = [
      ["Parameter", "Value", "Unit"],
      ["Model status", "Preliminary", ""],
      ["IT server load", itLoad, "kW"],
      ["PUE", pue, ""],
      ["Facility load", facilityLoad, "kW"],
      ["Annual electricity demand", annualDemand, "kWh"],
      ["Total roof area", roofArea, "m2"],
      ["Available roof area", availableArea, "m2"],
      ["Panel efficiency", panelEfficiency, "%"],
      ["Estimated panel count", panelCount, "panels"],
      ["Preliminary PV capacity", capacity, "kWp"],
      ["Assumed specific yield", specificYield, "kWh/kWp"],
      ["Estimated annual generation", annualYield, "kWh"],
      ["Potential energy offset before hourly matching",
        energyOffset.toFixed(4), "%"],
      [],
      ["Month", "Illustrative generation", "Unit"],
      ...monthlyData.map((item) => [
        item.month,
        item.generation.toFixed(4),
        "MWh"
      ])
    ];

    const csv = rows
      .map((row) =>
        row.map((value) =>
          `"${String(value).replaceAll('"', '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "SOLARIS_Preliminary_Results.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const pageDescriptions = {
    "Overview":
      "Rooftop solar feasibility for Metro Manila data centers.",

    "Building Setup":
      "Configure facility demand and available rooftop space.",

    "Solar Design":
      "Configure photovoltaic specifications and estimated capacity.",

    "Climate Analysis":
      "Explore the preliminary seasonal generation profile.",

    "Optimization":
      "Compare future solar installation configurations.",

    "Carbon Impact":
      "Evaluate the environmental benefits of rooftop solar.",

    "Financial Analysis":
      "Evaluate investment costs and potential electricity savings.",

    "Reports":
      "Export the current preliminary simulation results."
  };

  const pendingModules = {
    "Optimization": {
      icon: Settings2,
      description:
        "The optimization engine will compare panel tilt, orientation, spacing and annual energy yield."
    },

    "Carbon Impact": {
      icon: Leaf,
      description:
        "Avoided carbon emissions will be calculated using self-consumed solar electricity and applicable Philippine grid emission factors."
    },

    "Financial Analysis": {
      icon: Wallet,
      description:
        "Financial analysis will include installation costs, operating expenses, electricity tariffs, payback and discounted cash flow."
    }
  };

  /* =========================================
     LEFT COLUMN CONTENT
  ========================================= */

  function renderLeftColumn() {

    if (page === "Overview") {
      return (
        <Panel
          title="Energy Performance"
          description="Current system indicators"
          icon={Activity}
        >
          <div className="metrics-stack">

            <Metric
              title="Facility Demand"
              value={`${format(facilityLoad / 1000, 2)} MW`}
              subtitle="IT load × PUE"
              icon={Zap}
              color="navy"
            />

            <Metric
              title="Annual Electricity Consumption"
              value={`${format(annualDemand / 1e6, 2)} GWh`}
              subtitle="Continuous 24/7 operation"
              icon={Activity}
              color="navy"
            />

            <Metric
              title="Estimated PV Capacity"
              value={`${format(capacity, 1)} kWp`}
              subtitle={`${format(panelCount)} estimated panels`}
              icon={Sun}
              color="teal"
            />

            <Metric
              title="Potential Energy Offset"
              value={`${format(energyOffset, 2)}%`}
              subtitle="Before hourly energy matching"
              icon={Leaf}
              color="amber"
            />

          </div>
        </Panel>
      );
    }

    if (page === "Building Setup") {
      return (
        <Panel
          title="Building Specifications"
          description="Adjust the facility baseline"
          icon={Building2}
        >
          <div className="fields-stack">

            <Field
              label="IT Server Load"
              value={itLoad}
              onChange={setItLoad}
              min={100}
              max={3000}
              step={100}
              unit="kW"
            />

            <Field
              label="Power Usage Effectiveness"
              value={pue}
              onChange={setPue}
              min={1}
              max={2.5}
              step={0.05}
            />

            <Field
              label="Total Rooftop Area"
              value={roofArea}
              onChange={setRoofArea}
              min={500}
              max={20000}
              step={100}
              unit="m²"
            />

            <Field
              label="Usable Rooftop Percentage"
              value={usableRoof}
              onChange={setUsableRoof}
              min={10}
              max={100}
              step={5}
              unit="%"
            />

          </div>

          <button
            className="secondary-button"
            onClick={resetConfiguration}
          >
            Reset configuration
          </button>

        </Panel>
      );
    }

    if (page === "Solar Design") {
      return (
        <Panel
          title="Solar Panel Configuration"
          description="Preliminary photovoltaic design"
          icon={Sun}
        >
          <div className="fields-stack">

            <Field
              label="Solar Panel Efficiency"
              value={panelEfficiency}
              onChange={setPanelEfficiency}
              min={15}
              max={25}
              step={0.5}
              unit="%"
            />

            <Field
              label="Usable Rooftop Percentage"
              value={usableRoof}
              onChange={setUsableRoof}
              min={10}
              max={100}
              step={5}
              unit="%"
            />

          </div>

          <div className="summary-list">

            <SummaryRow
              label="Assumed panel area"
              value={`${panelArea} m²`}
            />

            <SummaryRow
              label="Rated panel power"
              value={`${format(panelPower * 1000)} W`}
            />

            <SummaryRow
              label="Available roof area"
              value={`${format(availableArea)} m²`}
            />

          </div>

          <button
            className="secondary-button"
            onClick={() => setModal("solar")}
          >
            <Info size={15} />
            View model assumptions
          </button>

        </Panel>
      );
    }

    if (page === "Climate Analysis") {
      return (
        <Panel
          title="Climate Configuration"
          description="Metro Manila reference location"
          icon={CloudSun}
        >
          <div className="location-visual">
            <CloudSun size={43} />
            <h3>Metro Manila</h3>
            <p>Philippines · Tropical climate</p>
          </div>

          <div className="summary-list">

            <SummaryRow
              label="Reference latitude"
              value="14.6° N"
            />

            <SummaryRow
              label="Reference longitude"
              value="120.98° E"
            />

            <SummaryRow
              label="Weather source"
              value="Illustrative profile"
            />

            <SummaryRow
              label="Historical dataset"
              value="Not connected"
            />

          </div>

          <button
            className="secondary-button"
            onClick={() => setModal("climate")}
          >
            <Info size={15} />
            View climate assumptions
          </button>

        </Panel>
      );
    }

    if (page === "Reports") {
      return (
        <Panel
          title="Export Simulation"
          description="Download your current scenario"
          icon={Download}
        >
          <div className="export-option">
            <FileText size={35} />
            <h3>Simulation Results</h3>

            <p>
              Export the building parameters,
              preliminary PV estimates and monthly
              generation values.
            </p>

            <ActionButton
              icon={Download}
              onClick={downloadCSV}
            >
              Download CSV
            </ActionButton>
          </div>

          <div className="notice">
            This report contains preliminary
            estimates, not a validated engineering
            assessment.
          </div>
        </Panel>
      );
    }

    const module = pendingModules[page];

    if (module) {
      const Icon = module.icon;

      return (
        <Panel
          title={page}
          description="Engineering module"
          icon={Icon}
        >
          <div className="pending-content">
            <div className="large-icon">
              <Icon size={43} />
            </div>

            <h3>{page}</h3>

            <p>{module.description}</p>

            <span className="status-pill">
              Pending model integration
            </span>
          </div>
        </Panel>
      );
    }

    return null;
  }

  /* =========================================
     RIGHT COLUMN CONTENT
  ========================================= */

  function renderRightColumn() {

    if (page === "Overview") {
      return (
        <Panel
          title="Simulation Results"
          description="Explore the current solar scenario"
          icon={BarChart3}
        >
          <div className="segmented-control">

            <button
              className={
                overviewTab === "chart"
                  ? "selected"
                  : ""
              }
              onClick={() => setOverviewTab("chart")}
            >
              <BarChart3 size={15} />
              Generation
            </button>

            <button
              className={
                overviewTab === "configuration"
                  ? "selected"
                  : ""
              }
              onClick={() =>
                setOverviewTab("configuration")
              }
            >
              <Settings2 size={15} />
              Configuration
            </button>

          </div>

          {overviewTab === "chart" ? (
            <div className="result-content">

              <div className="result-highlight">
                <span>Estimated annual generation</span>

                <strong>
                  {format(annualYield / 1e6, 2)} GWh
                </strong>

                <p>Illustrative monthly generation in MWh</p>
              </div>

              <SolarChart data={monthlyData} />

            </div>
          ) : (
            <div className="configuration-content">

              <div className="summary-list">

                <SummaryRow
                  label="IT server load"
                  value={`${format(itLoad)} kW`}
                />

                <SummaryRow
                  label="Power Usage Effectiveness"
                  value={format(pue, 2)}
                />

                <SummaryRow
                  label="Total rooftop area"
                  value={`${format(roofArea)} m²`}
                />

                <SummaryRow
                  label="Usable rooftop"
                  value={`${usableRoof}%`}
                />

                <SummaryRow
                  label="Panel efficiency"
                  value={`${panelEfficiency}%`}
                />

                <SummaryRow
                  label="Estimated panel count"
                  value={format(panelCount)}
                />

              </div>

              <ActionButton
                icon={Settings2}
                onClick={() =>
                  selectPage("Building Setup")
                }
              >
                Edit Configuration
              </ActionButton>

            </div>
          )}

        </Panel>
      );
    }

    if (page === "Building Setup") {
      return (
        <Panel
          title="Calculated Building Demand"
          description="Automatically updated results"
          icon={Zap}
        >
          <div className="result-highlight">
            <span>Total continuous facility load</span>
            <strong>
              {format(facilityLoad / 1000, 2)} MW
            </strong>
            <p>IT server demand multiplied by PUE</p>
          </div>

          <div className="summary-list">

            <SummaryRow
              label="IT server consumption"
              value={`${format(itLoad)} kW`}
            />

            <SummaryRow
              label="Supporting infrastructure"
              value={`${format(infrastructureLoad)} kW`}
            />

            <SummaryRow
              label="Daily electricity demand"
              value={`${format(dailyDemand / 1000, 2)} MWh`}
            />

            <SummaryRow
              label="Annual electricity demand"
              value={`${format(annualDemand / 1e6, 2)} GWh`}
            />

            <SummaryRow
              label="Available rooftop area"
              value={`${format(availableArea)} m²`}
            />

          </div>

          <ActionButton
            onClick={() => selectPage("Solar Design")}
          >
            Configure Solar System
          </ActionButton>

        </Panel>
      );
    }

    if (page === "Solar Design") {
      return (
        <Panel
          title="Solar Design Results"
          description="Preliminary rooftop capacity"
          icon={Layers}
        >
          <div className="result-highlight">
            <span>Estimated installed capacity</span>
            <strong>{format(capacity, 1)} kWp</strong>
            <p>Based on simplified panel packing</p>
          </div>

          <div className="summary-list">

            <SummaryRow
              label="Estimated solar panels"
              value={format(panelCount)}
            />

            <SummaryRow
              label="Estimated annual generation"
              value={`${format(annualYield / 1e6, 2)} GWh`}
            />

            <SummaryRow
              label="Potential annual energy offset"
              value={`${format(energyOffset, 2)}%`}
            />

            <SummaryRow
              label="Assumed specific yield"
              value="1,350 kWh/kWp"
            />

          </div>

          <ActionButton
            onClick={() =>
              selectPage("Climate Analysis")
            }
          >
            View Climate Analysis
          </ActionButton>

        </Panel>
      );
    }

    if (page === "Climate Analysis") {
      return (
        <Panel
          title="Seasonal Solar Generation"
          description="Illustrative monthly production"
          icon={BarChart3}
        >
          <div className="result-content">

            <div className="result-highlight">
              <span>Estimated annual generation</span>
              <strong>
                {format(annualYield / 1e6, 2)} GWh
              </strong>
              <p>Historical weather integration pending</p>
            </div>

            <SolarChart data={monthlyData} />

          </div>
        </Panel>
      );
    }

    return (
      <Panel
        title="Current System Summary"
        description="Active simulation parameters"
        icon={Activity}
      >
        <div className="result-highlight">
          <span>Preliminary solar capacity</span>
          <strong>{format(capacity, 1)} kWp</strong>
          <p>{format(panelCount)} estimated panels</p>
        </div>

        <div className="summary-list">

          <SummaryRow
            label="Facility demand"
            value={`${format(facilityLoad / 1000, 2)} MW`}
          />

          <SummaryRow
            label="Annual electricity demand"
            value={`${format(annualDemand / 1e6, 2)} GWh`}
          />

          <SummaryRow
            label="Estimated solar generation"
            value={`${format(annualYield / 1e6, 2)} GWh`}
          />

          <SummaryRow
            label="Potential annual energy offset"
            value={`${format(energyOffset, 2)}%`}
          />

        </div>

        <ActionButton
          onClick={() => selectPage("Overview")}
        >
          Return to Overview
        </ActionButton>

      </Panel>
    );
  }

  /* =========================================
     MAIN INTERFACE
  ========================================= */

  return (
    <div className="app-shell">

      {/* TOP HEADER */}

      <header className="glass app-header">

        <div className="brand">

          <div className="brand-icon">
            <Sun size={27} />
          </div>

          <div className="brand-text">
            <h1>SOLARIS</h1>
            <p>SOLAR INTELLIGENCE PLATFORM</p>
          </div>

        </div>

        <div className="header-right">

          <div className="location">
            <MapPin size={15} />
            Metro Manila, PH
          </div>

          <span className="prototype-label">
            <span className="status-dot" />
            Research Prototype
          </span>

        </div>

      </header>

      {/* NAVIGATION BUTTONS */}

      <nav
        className="glass navigation-bar"
        aria-label="Main navigation"
      >
        {navigation.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`nav-item ${
              page === name ? "active" : ""
            }`}
            onClick={() => selectPage(name)}
            aria-current={
              page === name ? "page" : undefined
            }
          >
            <Icon size={17} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      {/* MAIN CONTENT */}

      <main className="main-content">

        <section className="page-heading">

          <div className="page-title">

            <p className="eyebrow">
              ROOFTOP ENERGY FEASIBILITY
            </p>

            <h1>
              {page === "Overview"
                ? "Energy Overview"
                : page}
            </h1>

            <p className="page-description">
              {pageDescriptions[page]}
            </p>

          </div>

          <button
            className="details-button"
            onClick={() => setModal("interpretation")}
          >
            <FileText size={16} />
            <span>View Interpretation</span>
          </button>

        </section>

        {/* SMALL SCREEN COLUMN SWITCHER */}

        <div className="mobile-column-switch">

          <button
            className={
              mobileColumn === "left" ? "selected" : ""
            }
            onClick={() => setMobileColumn("left")}
          >
            {page === "Overview"
              ? "Performance"
              : "Configuration"}
          </button>

          <button
            className={
              mobileColumn === "right" ? "selected" : ""
            }
            onClick={() => setMobileColumn("right")}
          >
            Results
          </button>

        </div>

        {/* TRUE TWO-COLUMN WORKSPACE */}

        <div
          className={`two-column-workspace show-${mobileColumn}`}
        >

          <div className="workspace-column left-column">
            {renderLeftColumn()}
          </div>

          <div className="workspace-column right-column">
            {renderRightColumn()}
          </div>

        </div>

      </main>

      {/* FOOTER */}

      <footer className="app-footer">

        <div>
          <Grid2X2 size={13} />
          SOLARIS · Research Edition
        </div>

        <span>Preliminary engineering model</span>

      </footer>

      {/* ON-DEMAND POP-UPS */}

      {modal && (
        <Modal
          title={
            modal === "solar"
              ? "Solar Model Assumptions"
              : modal === "climate"
              ? "Climate Model Assumptions"
              : "Results Interpretation"
          }
          onClose={() => setModal(null)}
        >

          {modal === "interpretation" && (
            <div className="insights-grid">

              <article className="insight-card">
                <h3>Facility Energy Demand</h3>

                <p>
                  The data center requires a continuous
                  electrical load of{" "}
                  {format(facilityLoad / 1000, 2)} MW,
                  equivalent to{" "}
                  {format(annualDemand / 1e6, 2)} GWh
                  annually.
                </p>
              </article>

              <article className="insight-card">
                <h3>Rooftop Solar Potential</h3>

                <p>
                  The simplified model estimates{" "}
                  {format(panelCount)} solar panels
                  with a combined capacity of{" "}
                  {format(capacity, 1)} kWp.
                  Actual placement requires geometric
                  and shading analysis.
                </p>
              </article>

              <article className="insight-card">
                <h3>Potential Energy Offset</h3>

                <p>
                  Estimated annual generation is{" "}
                  {format(annualYield / 1e6, 2)} GWh,
                  equivalent to{" "}
                  {format(energyOffset, 2)}% of annual
                  demand before hourly energy matching.
                </p>
              </article>

              <article className="insight-card amber-insight">
                <h3>Model Limitations</h3>

                <p>
                  Historical weather, shading,
                  inverter losses, hourly self-consumption,
                  carbon emissions and financial
                  performance are not yet modeled.
                </p>
              </article>

            </div>
          )}

          {modal === "solar" && (
            <div className="insights-grid">

              <article className="insight-card">
                <h3>Panel Packing</h3>
                <p>
                  The panel count is calculated by
                  dividing available rooftop area
                  by the assumed panel area of 2.6 m².
                  Row spacing is not yet included.
                </p>
              </article>

              <article className="insight-card">
                <h3>Rated Power</h3>
                <p>
                  Panel output is estimated from
                  panel surface area and efficiency
                  at standard irradiance of
                  1,000 W/m².
                </p>
              </article>

              <article className="insight-card">
                <h3>Annual Generation</h3>
                <p>
                  Annual generation uses an assumed
                  specific yield of 1,350 kWh/kWp.
                  This is not yet weather-derived.
                </p>
              </article>

              <article className="insight-card amber-insight">
                <h3>Engineering Limitations</h3>
                <p>
                  Structural loading, wind resistance,
                  electrical protection, shading and
                  rooftop obstacles require further
                  engineering analysis.
                </p>
              </article>

            </div>
          )}

          {modal === "climate" && (
            <div className="insights-grid">

              <article className="insight-card">
                <h3>Reference Location</h3>
                <p>
                  Metro Manila is represented by
                  approximate coordinates of
                  14.6° N and 120.98° E.
                </p>
              </article>

              <article className="insight-card">
                <h3>Seasonal Profile</h3>
                <p>
                  The chart uses illustrative monthly
                  weights to represent seasonal
                  changes in potential generation.
                </p>
              </article>

              <article className="insight-card">
                <h3>Historical Weather</h3>
                <p>
                  NASA POWER weather integration
                  will be implemented during
                  the simulation engine stage.
                </p>
              </article>

              <article className="insight-card amber-insight">
                <h3>Data Limitations</h3>
                <p>
                  The displayed generation is not
                  currently based on measured or
                  retrieved historical weather data.
                </p>
              </article>

            </div>
          )}

        </Modal>
      )}

    </div>
  );
}
