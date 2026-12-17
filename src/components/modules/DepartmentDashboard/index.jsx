import {
  AccountBalanceOutlined, ApartmentOutlined, ArrowForwardRounded,
  AssignmentTurnedInOutlined, CheckCircleOutlineRounded, EngineeringOutlined,
  FactCheckOutlined, LandscapeOutlined, PaymentsOutlined,
  PendingActionsOutlined, ReceiptLongOutlined, RequestQuoteOutlined,
  TrendingUpRounded,
} from "@mui/icons-material";
import { Box, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/theme";
import "./index.css";

const iconMap = {
  payment: PaymentsOutlined, revenue: AccountBalanceOutlined,
  invoice: ReceiptLongOutlined, outstanding: RequestQuoteOutlined,
  inspection: FactCheckOutlined, engineering: EngineeringOutlined,
  approval: AssignmentTurnedInOutlined, pending: PendingActionsOutlined,
  land: LandscapeOutlined, infrastructure: ApartmentOutlined,
};

const dashboardData = {
  finance: {
    eyebrow: "Revenue Collection & Settlement",
    title: "Finance Dashboard",
    description: "Verify payments, monitor collections and resolve outstanding dues.",
    accent: "#147d64",
    metrics: [
      { label: "Payments Received", value: "PKR 18.4M", detail: "Current month collection", trend: "+11.8%", icon: "revenue", tone: "green" },
      { label: "Pending Verification", value: "24", detail: "Receipts awaiting review", trend: "6 urgent", icon: "payment", tone: "gold" },
      { label: "Completed Payments", value: "186", detail: "Successfully reconciled", trend: "+9.2%", icon: "invoice", tone: "blue" },
      { label: "Outstanding Amount", value: "PKR 3.2M", detail: "Across 17 applications", trend: "-4.1%", icon: "outstanding", tone: "orange" },
    ],
    workflow: [
      { label: "Invoice Generated", value: 42, total: 48 },
      { label: "Payment Submitted", value: 35, total: 48 },
      { label: "RCS Verification", value: 24, total: 48 },
      { label: "Reconciled", value: 19, total: 48 },
    ],
    quickActions: [
      { label: "Verify Payments", description: "Review submitted receipts", to: "/Investment-Promotion/Business/payments", icon: "payment" },
      { label: "Manage Invoices", description: "Issue and review invoices", to: "/Investment-Promotion/Business/Invoice", icon: "invoice" },
      { label: "Revenue Report", description: "View collection summary", to: "/Finance/dashboard", icon: "revenue" },
    ],
    activities: [
      ["PAY-2026-0186", "Al Noor Textiles", "PKR 480,000", "Completed", "18 Nov 2026"],
      ["PAY-2026-0185", "Prime Engineering", "PKR 725,000", "Verification", "18 Nov 2026"],
      ["PAY-2026-0184", "Safa Industries", "PKR 315,000", "Pending", "17 Nov 2026"],
      ["PAY-2026-0183", "National Exports", "PKR 1,120,000", "Outstanding", "16 Nov 2026"],
    ],
    tableHeaders: ["Payment ID", "Investor", "Amount", "Status", "Updated"],
  },
  engineering: {
    eyebrow: "Pre-possession & Technical Services",
    title: "Engineering Dashboard",
    description: "Monitor site readiness, inspections and technical approvals.",
    accent: "#3159b5",
    metrics: [
      { label: "Active Site Plans", value: "38", detail: "Pre-possession planning", trend: "+5 this week", icon: "engineering", tone: "blue" },
      { label: "Pending Inspections", value: "12", detail: "Site visits to schedule", trend: "4 urgent", icon: "inspection", tone: "orange" },
      { label: "Ready for Possession", value: "21", detail: "Sites technically cleared", trend: "+8.6%", icon: "land", tone: "green" },
      { label: "Awaiting Approval", value: "09", detail: "Drawings and evaluations", trend: "Within SLA", icon: "approval", tone: "gold" },
    ],
    workflow: [
      { label: "Physical Inspection", value: 34, total: 42 },
      { label: "Site Readiness", value: 27, total: 42 },
      { label: "Drawing Review", value: 18, total: 42 },
      { label: "Engineering Approval", value: 12, total: 42 },
    ],
    quickActions: [
      { label: "Physical Inspection", description: "Schedule and record visits", to: "/EM/GM/physicalInspection", icon: "inspection" },
      { label: "Site Construction Plan", description: "Review technical plans", to: "/EM/GM/siteContructionPlan", icon: "engineering" },
      { label: "Drawing Approval", description: "Process drawing reviews", to: "/EM/GM/drawingApproval", icon: "approval" },
      { label: "Possession Order", description: "Manage cleared sites", to: "/EM/GM/possessionOrder", icon: "land" },
    ],
    activities: [
      ["ENG-2026-0098", "Plot K-17", "Physical Inspection", "Scheduled", "19 Nov 2026"],
      ["ENG-2026-0097", "Plot A-08", "Drawing Review", "Under Review", "18 Nov 2026"],
      ["ENG-2026-0096", "Plot C-22", "Site Readiness", "Approved", "17 Nov 2026"],
      ["ENG-2026-0095", "Plot B-11", "Technical Evaluation", "Pending", "16 Nov 2026"],
    ],
    tableHeaders: ["Reference", "Site", "Activity", "Status", "Target Date"],
  },
  facilities: {
    eyebrow: "Land, Possession & Infrastructure",
    title: "Facilities Management Dashboard",
    description: "Track plot allocations, possession records and service requests.",
    accent: "#8a6414",
    metrics: [
      { label: "Allocated Plots", value: "128", detail: "Active plot allocations", trend: "+7 this month", icon: "land", tone: "blue" },
      { label: "Pending Possession", value: "14", detail: "Handover actions due", trend: "5 urgent", icon: "pending", tone: "orange" },
      { label: "Open Service Requests", value: "31", detail: "Infrastructure requests", trend: "-8.2%", icon: "infrastructure", tone: "gold" },
      { label: "Requests Resolved", value: "94%", detail: "Within service target", trend: "+3.4%", icon: "approval", tone: "green" },
    ],
    workflow: [
      { label: "Plot Allocation", value: 46, total: 52 },
      { label: "Possession Documentation", value: 34, total: 52 },
      { label: "Infrastructure Review", value: 23, total: 52 },
      { label: "Request Closure", value: 18, total: 52 },
    ],
    quickActions: [
      { label: "Possession Records", description: "View plot handover status", to: "/EM/GM/possessionOrder", icon: "land" },
      { label: "Infrastructure Requests", description: "Manage facility helpdesk", to: "/FM/GM/Helpdesk", icon: "infrastructure" },
      { label: "Issue NOCs", description: "Review facility clearances", to: "/FM/GM/IssuanceOfNOCs", icon: "approval" },
      { label: "Gate Passes", description: "Manage access requests", to: "/FM/GM/IssuanceOfGatePasses", icon: "pending" },
    ],
    activities: [
      ["FM-2026-0142", "Plot D-14", "Water Connection", "In Progress", "20 Nov 2026"],
      ["FM-2026-0141", "Plot A-03", "Possession Record", "Completed", "18 Nov 2026"],
      ["FM-2026-0140", "Plot F-09", "Road Maintenance", "Assigned", "19 Nov 2026"],
      ["FM-2026-0139", "Plot C-18", "Electricity Request", "Pending", "21 Nov 2026"],
    ],
    tableHeaders: ["Request ID", "Location", "Request", "Status", "Target Date"],
  },
};

const statusClass = (status) => String(status).toLowerCase().replace(/\s+/g, "-");

export default function DepartmentDashboard({ department }) {
  const { themeMode } = useTheme();
  const data = dashboardData[department];
  const theme = createTheme({ palette: { mode: themeMode === "dark" ? "dark" : "light" } });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className={`department-dashboard department-dashboard--${themeMode}`} style={{ "--department-accent": data.accent }}>
        <header className="department-dashboard__header">
          <div><span className="department-dashboard__eyebrow">{data.eyebrow}</span><h1>{data.title}</h1><p>{data.description}</p></div>
          <span className="department-dashboard__live"><i /> Live operational view</span>
        </header>

        <section className="department-kpis" aria-label="Department statistics">
          {data.metrics.map((metric) => {
            const Icon = iconMap[metric.icon] || TrendingUpRounded;
            return <article className={`department-kpi department-kpi--${metric.tone}`} key={metric.label}><div className="department-kpi__top"><span className="department-kpi__icon"><Icon /></span><span className="department-kpi__trend">{metric.trend}</span></div><strong>{metric.value}</strong><h2>{metric.label}</h2><p>{metric.detail}</p></article>;
          })}
        </section>

        <section className="department-dashboard__grid">
          <article className="department-panel">
            <div className="department-panel__header"><div><span>Workflow</span><h2>Process tracking</h2><p>Current items progressing through each stage</p></div><TrendingUpRounded /></div>
            <div className="department-workflow">{data.workflow.map((item) => { const percentage = Math.round((item.value / item.total) * 100); return <div className="department-workflow__row" key={item.label}><div><span>{item.label}</span><strong>{item.value} / {item.total}</strong></div><div className="department-workflow__track"><i style={{ width: `${percentage}%` }} /></div><small>{percentage}%</small></div>; })}</div>
          </article>
          <article className="department-panel">
            <div className="department-panel__header"><div><span>Shortcuts</span><h2>Quick access</h2><p>Open frequently used modules</p></div><ArrowForwardRounded /></div>
            <div className="department-actions">{data.quickActions.map((action) => { const Icon = iconMap[action.icon] || AssignmentTurnedInOutlined; return <Link to={action.to} className="department-action" key={action.label}><span><Icon /></span><div><strong>{action.label}</strong><small>{action.description}</small></div><ArrowForwardRounded /></Link>; })}</div>
          </article>
        </section>

        <section className="department-panel department-panel--table">
          <div className="department-panel__header"><div><span>Operations</span><h2>Recent activity</h2><p>Latest departmental actions requiring visibility</p></div><CheckCircleOutlineRounded /></div>
          <div className="department-table-wrap"><table className="department-table"><thead><tr>{data.tableHeaders.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{data.activities.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{index === 3 ? <span className={`department-status department-status--${statusClass(cell)}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div>
        </section>
      </Box>
    </ThemeProvider>
  );
}

DepartmentDashboard.propTypes = { department: PropTypes.oneOf(["finance", "engineering", "facilities"]).isRequired };
