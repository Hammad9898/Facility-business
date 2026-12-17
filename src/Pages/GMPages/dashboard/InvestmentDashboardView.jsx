import {
  AccessTimeOutlined,
  AccountBalanceOutlined,
  AssignmentOutlined,
  AssignmentTurnedInOutlined,
  AutorenewRounded,
  CheckCircleOutlineRounded,
  GroupsOutlined,
  LandscapeOutlined,
  PendingActionsOutlined,
  TrendingUpRounded,
  WarningAmberRounded,
} from "@mui/icons-material";
import PropTypes from "prop-types";

const viewData = {
  pipeline: {
    eyebrow: "Application lifecycle",
    title: "Application Pipeline",
    subtitle: "Track investment proposals from submission to license execution.",
    kpis: [
      ["Applications received", "342", "Current reporting period", "blue", AssignmentOutlined],
      ["Under processing", "96", "Across active workflow stages", "gold", AutorenewRounded],
      ["Clarifications open", "14", "Awaiting officer or applicant response", "orange", WarningAmberRounded],
      ["Licenses executed", "118", "Completed investor onboarding", "green", CheckCircleOutlineRounded],
    ],
    funnelTitle: "End-to-end conversion funnel",
    funnelSubtitle: "Applications progressing through the investment promotion workflow",
    funnel: [
      ["Applications submitted", 342],
      ["Initial scrutiny completed", 290],
      ["Recommendation approved", 244],
      ["Plots allotted", 188],
      ["Provisional approval issued", 162],
      ["Payment verified", 145],
      ["Final approval issued", 131],
      ["License agreement executed", 118],
    ],
    breakdownTitle: "Active workload by stage",
    breakdown: [
      ["Application Info", 12, "#3159b5"],
      ["Initial Scrutiny", 18, "#4f75cf"],
      ["Recommendation & Reviews", 31, "#d6a521"],
      ["Allotment", 9, "#9a7b1f"],
      ["Provisional Approval", 11, "#34a853"],
      ["Payment / Final / License", 15, "#65b77a"],
    ],
    tableTitle: "Pipeline exceptions",
    columns: ["Application", "Current Stage", "Age", "Assigned To", "Exception"],
    rows: [
      ["IP-2026-00000026", "Final Approval", "2 days", "Chairman Office", "Within SLA"],
      ["IP-2026-00000022", "Provisional Approval", "5 days", "GM IP", "Clarification"],
      ["IP-2026-00000019", "Recommendation", "8 days", "Deputy Manager", "SLA risk"],
      ["IP-2026-00000016", "Initial Scrutiny", "11 days", "Assistant Manager", "Overdue"],
    ],
  },
  approvals: {
    eyebrow: "Governance & turnaround",
    title: "Approvals & SLA",
    subtitle: "Monitor officer queues, decision ageing and clarification cycles.",
    kpis: [
      ["Pending decisions", "41", "Assigned across approval levels", "blue", PendingActionsOutlined],
      ["Within SLA", "29", "71% of pending applications", "green", CheckCircleOutlineRounded],
      ["At SLA risk", "7", "Due within the next 24 hours", "gold", AccessTimeOutlined],
      ["Overdue", "5", "Immediate action required", "orange", WarningAmberRounded],
    ],
    funnelTitle: "Approval queue by authority",
    funnelSubtitle: "Pending applications currently assigned at each review level",
    funnel: [
      ["Assistant Manager Review", 12],
      ["Deputy Manager Review", 9],
      ["Manager Review", 7],
      ["General Manager Review", 6],
      ["Director Review", 4],
      ["Chairman Approval", 2],
      ["Secretary Approval", 1],
    ],
    breakdownTitle: "Decision outcomes",
    breakdown: [
      ["Approved / Forwarded", 68, "#21833b"],
      ["Clarification", 18, "#d6a521"],
      ["Returned", 9, "#d95151"],
      ["Pending", 41, "#3159b5"],
    ],
    tableTitle: "Oldest pending approvals",
    columns: ["Application", "Authority", "Assigned Officer", "Pending Since", "SLA"],
    rows: [
      ["IP-2026-00000016", "AM Review", "Yasir", "06-Nov-2026", "Overdue"],
      ["IP-2026-00000019", "DM Review", "Khalid", "09-Nov-2026", "Overdue"],
      ["IP-2026-00000022", "GM Review", "Sami", "12-Nov-2026", "At risk"],
      ["IP-2026-00000026", "Chairman Approval", "Chairman Office", "17-Nov-2026", "Within SLA"],
    ],
  },
  allotment: {
    eyebrow: "Industrial land portfolio",
    title: "Land & Allotment",
    subtitle: "View allocated plots, available inventory and lease commitments.",
    kpis: [
      ["Plots allotted", "188", "Across all phases and sectors", "blue", LandscapeOutlined],
      ["Allotted area", "1.84M m²", "Active investment projects", "green", AssignmentTurnedInOutlined],
      ["Constructed plots", "73", "38.8% of allotted plots", "gold", CheckCircleOutlineRounded],
      ["Lease actions due", "12", "Renewals or agreements pending", "orange", AccessTimeOutlined],
    ],
    funnelTitle: "Allotment portfolio by phase",
    funnelSubtitle: "Plot allocation volume across EPZA development phases",
    funnel: [
      ["Main Zone — Phase 1", 72],
      ["Main Zone — Phase 2", 54],
      ["Main Zone — Phase 3", 31],
      ["Sector expansion areas", 19],
      ["Other zones", 12],
    ],
    breakdownTitle: "Plot utilisation",
    breakdown: [
      ["Constructed", 73, "#21833b"],
      ["Under construction", 49, "#3159b5"],
      ["Not constructed", 51, "#d6a521"],
      ["Lease action required", 15, "#d95151"],
    ],
    tableTitle: "Recent allotments",
    columns: ["Application", "Company", "Phase / Sector", "Plot", "Area"],
    rows: [
      ["IP-2026-00000026", "Qazi", "Phase 2 / Sector 2", "14", "5,000 m²"],
      ["IP-2026-00000022", "Qazi Industries", "Phase 1 / Sector 1", "160", "5,000 m²"],
      ["IP-2026-00000021", "Food Manufacturing Unit", "Phase 1 / Sector 1", "012421", "10,000 m²"],
      ["IP-2026-00000019", "Export Textile Ltd.", "Phase 3 / Sector B", "B-18", "7,500 m²"],
    ],
  },
  payments: {
    eyebrow: "Revenue assurance",
    title: "Revenue & Payments",
    subtitle: "Monitor AGR invoices, payment verification and receiving letters.",
    kpis: [
      ["Invoices issued", "156", "Annual Ground Rent invoices", "blue", AssignmentOutlined],
      ["Amount collected", "USD 1.28M", "Verified payments", "green", AccountBalanceOutlined],
      ["Under verification", "8", "Pay orders awaiting review", "gold", AutorenewRounded],
      ["Outstanding", "USD 184K", "Unpaid or rejected submissions", "orange", WarningAmberRounded],
    ],
    funnelTitle: "Payment processing funnel",
    funnelSubtitle: "Movement from invoice issuance to receiving letter",
    funnel: [
      ["Invoices issued", 156],
      ["Payment submitted", 148],
      ["Under verification", 8],
      ["Payment verified", 140],
      ["Receiving letter issued", 140],
    ],
    breakdownTitle: "Invoice status",
    breakdown: [
      ["Paid / Verified", 140, "#21833b"],
      ["Under Verification", 8, "#3159b5"],
      ["Unpaid", 5, "#d6a521"],
      ["Rejected", 3, "#d95151"],
    ],
    tableTitle: "Latest payment activity",
    columns: ["Invoice", "Application", "Amount", "Payment Status", "Receipt"],
    rows: [
      ["EPZA-INV-2026-000026", "IP-2026-00000026", "USD 7,500.00", "Verified", "EPZA-RCV-2026-000026"],
      ["EPZA-INV-2026-000023", "IP-2026-00000023", "USD 898.50", "Verified", "EPZA-RCV-2026-000023"],
      ["EPZA-INV-2026-000022", "IP-2026-00000022", "USD 5,200.00", "Under Verification", "Pending"],
      ["EPZA-INV-2026-000019", "IP-2026-00000019", "USD 4,750.00", "Unpaid", "—"],
    ],
  },
  investors: {
    eyebrow: "Investor onboarding",
    title: "Investor Conversion",
    subtitle: "Measure conversion from guest applicant to licensed EPZA investor.",
    kpis: [
      ["Guest applicants", "342", "Investment applications submitted", "blue", GroupsOutlined],
      ["Provisional approvals", "162", "47.4% of submitted applications", "gold", AssignmentTurnedInOutlined],
      ["Final approvals", "131", "80.9% of provisional approvals", "green", CheckCircleOutlineRounded],
      ["Active investors", "118", "License agreement completed", "green", TrendingUpRounded],
    ],
    funnelTitle: "Guest-to-investor journey",
    funnelSubtitle: "Conversion across key commercial milestones",
    funnel: [
      ["Guest application submitted", 342],
      ["Application accepted", 290],
      ["Plot allotted", 188],
      ["Provisional approval", 162],
      ["Payment verified", 145],
      ["Final approval", 131],
      ["License executed / Investor", 118],
    ],
    breakdownTitle: "Investor onboarding status",
    breakdown: [
      ["Active investors", 118, "#21833b"],
      ["Final approval pending", 14, "#3159b5"],
      ["License agreement pending", 13, "#d6a521"],
      ["Clarification / Returned", 17, "#d95151"],
    ],
    tableTitle: "Recent investor milestones",
    columns: ["Application", "Company", "Latest Milestone", "Date", "Status"],
    rows: [
      ["IP-2026-00000026", "Qazi", "Final Approval Letter", "17-Nov-2026", "In Progress"],
      ["IP-2026-00000023", "Qazi Ahmed", "Payment Receiving Letter", "16-Nov-2026", "Completed"],
      ["IP-2026-00000022", "Qazi Industries", "Provisional Approval", "13-Nov-2026", "Completed"],
      ["IP-2026-00000021", "Food Manufacturing Unit", "Allotment", "12-Nov-2026", "Completed"],
    ],
  },
};

function DashboardFilters() {
  return (
    <section className="analytics-filterbar" aria-label="Dashboard filters">
      <label>
        <span>Period</span>
        <select defaultValue="12m"><option value="12m">Last 12 months</option><option value="6m">Last 6 months</option><option value="30d">Last 30 days</option></select>
      </label>
      <label>
        <span>Zone</span>
        <select defaultValue="all"><option value="all">All zones</option><option>Main Zone</option><option>Karachi Export Processing Zone</option></select>
      </label>
      <label>
        <span>Phase</span>
        <select defaultValue="all"><option value="all">All phases</option><option>Phase 1</option><option>Phase 2</option><option>Phase 3</option></select>
      </label>
      <label>
        <span>Application Type</span>
        <select defaultValue="all"><option value="all">All application types</option><option>New Allotment</option><option>Sale Transfer</option></select>
      </label>
      <button type="button">Apply</button>
      <button type="button" className="analytics-filterbar__reset">Reset</button>
    </section>
  );
}

function DashboardKpis({ items }) {
  return (
    <section className="analytics-view-kpis">
      {items.map(([label, value, detail, tone, Icon]) => (
        <article className={`analytics-view-kpi analytics-view-kpi--${tone}`} key={label}>
          <span className="analytics-view-kpi__icon"><Icon /></span>
          <div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
        </article>
      ))}
    </section>
  );
}

DashboardKpis.propTypes = { items: PropTypes.arrayOf(PropTypes.array).isRequired };

function FunnelPanel({ title, subtitle, items }) {
  const maximum = Math.max(...items.map(([, value]) => value));
  return (
    <article className="analytics-panel analytics-flow-panel">
      <div className="analytics-panel-header"><div><h2>{title}</h2><p>{subtitle}</p></div></div>
      <div className="analytics-flow-list">
        {items.map(([label, value], index) => (
          <div className="analytics-flow-row" key={label}>
            <span>{label}</span>
            <div><i style={{ width: `${Math.max((value / maximum) * 100, 8)}%` }}><b>{value.toLocaleString()}</b></i></div>
            <small>{index ? `${Math.round((value / items[index - 1][1]) * 100)}%` : "100%"}</small>
          </div>
        ))}
      </div>
    </article>
  );
}

FunnelPanel.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.array).isRequired,
};

function BreakdownPanel({ title, items }) {
  const total = items.reduce((sum, [, value]) => sum + value, 0);
  let offset = 0;
  return (
    <article className="analytics-panel analytics-breakdown-panel">
      <div className="analytics-panel-header"><div><h2>{title}</h2><p>Current operational distribution</p></div></div>
      <div className="analytics-breakdown-chart">
        <div className="analytics-donut analytics-donut--compact">
          <svg viewBox="0 0 220 220" aria-hidden="true">
            {items.map(([label, value, color]) => {
              const start = offset;
              offset += value;
              return <circle key={label} cx="110" cy="110" r="88" fill="none" stroke={color} strokeWidth="34" pathLength="100" strokeDasharray={`${(value / total) * 100 - 0.5} 100`} strokeDashoffset={-(start / total) * 100} transform="rotate(-90 110 110)" />;
            })}
          </svg>
          <div className="analytics-donut__center"><strong>{total}</strong><span>Total</span></div>
        </div>
        <div className="analytics-legend">
          {items.map(([label, value, color]) => (
            <div className="analytics-legend-row" key={label}>
              <span className="analytics-legend-swatch" style={{ backgroundColor: color }} />
              <span className="analytics-legend-label">{label}</span>
              <strong>{value}</strong>
              <span className="analytics-legend-percent">{Math.round((value / total) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

BreakdownPanel.propTypes = {
  title: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.array).isRequired,
};

function OperationsTable({ title, columns, rows }) {
  return (
    <article className="analytics-panel analytics-operations-panel">
      <div className="analytics-panel-header"><div><h2>{title}</h2><p>Operational records requiring visibility</p></div></div>
      <div className="analytics-table-wrap">
        <table className="analytics-table">
          <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row.join("-")}>{row.map((cell, index) => <td key={`${cell}-${index}`}>{index === 0 ? <strong className="analytics-application-number">{cell}</strong> : cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </article>
  );
}

OperationsTable.propTypes = {
  title: PropTypes.string.isRequired,
  columns: PropTypes.arrayOf(PropTypes.string).isRequired,
  rows: PropTypes.arrayOf(PropTypes.array).isRequired,
};

export default function InvestmentDashboardView({ view }) {
  const data = viewData[view] || viewData.pipeline;
  return (
    <>
      <header className="analytics-page-header">
        <div className="analytics-page-heading">
          <span className="analytics-page-heading__eyebrow">{data.eyebrow}</span>
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
        </div>
        <div className="analytics-header-meta"><span className="analytics-live-dot" />Operational data</div>
      </header>
      <DashboardFilters />
      <DashboardKpis items={data.kpis} />
      <section className="analytics-view-grid">
        <FunnelPanel title={data.funnelTitle} subtitle={data.funnelSubtitle} items={data.funnel} />
        <BreakdownPanel title={data.breakdownTitle} items={data.breakdown} />
      </section>
      <OperationsTable title={data.tableTitle} columns={data.columns} rows={data.rows} />
    </>
  );
}

InvestmentDashboardView.propTypes = { view: PropTypes.string.isRequired };
