import {
  AccountBalanceOutlined,
  ArrowDownwardRounded,
  ArrowUpwardRounded,
  AssignmentTurnedInOutlined,
  AutorenewRounded,
  DonutLargeRounded,
  FilterAltOutlined,
  GroupsOutlined,
  NewReleasesOutlined,
  PendingActionsOutlined,
  PaymentsOutlined,
  PublicRounded,
  TrendingUpRounded,
  VerifiedOutlined,
} from "@mui/icons-material";
import {
  Box,
  createTheme,
  CssBaseline,
  ThemeProvider,
} from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Area,
  Bar,
  BarChart,
  Cell,
  ComposedChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "../../../context/theme";
import {
  getDashboardApplicationTypes,
  getDashboardMenus,
  getDashboardZones,
  resetDashboardLayout,
  saveDashboardLayout,
} from "../../../api/dashboard/dashboard";
import InvestmentDashboardView from "./InvestmentDashboardView";
import "./index.css";

const kpis = [
  { permissionKey: "Total_Applications", label: "Total Applications", value: "342", detail: "Across all workflow stages", trend: "+12.5%", direction: "up", icon: AssignmentTurnedInOutlined, tone: "blue" },
  { permissionKey: "New_Applications", label: "New Applications", value: "38", detail: "Received in selected period", trend: "+8.4%", direction: "up", icon: NewReleasesOutlined, tone: "gold" },
  { permissionKey: "Under_Processing", label: "Under Processing", value: "96", detail: "Across active workflow stages", trend: "+6.8%", direction: "up", icon: AutorenewRounded, tone: "blue" },
  { permissionKey: "Pending_My_Action", label: "Pending My Action", value: "41", detail: "Assigned to your work queue", trend: "-6.2%", direction: "down", icon: PendingActionsOutlined, tone: "orange" },
  { permissionKey: "Approved_Applications", label: "Approved Applications", value: "118", detail: "Applications approved in selected period", trend: "+15.9%", direction: "up", icon: VerifiedOutlined, tone: "green" },
  { permissionKey: "Active_Investors", label: "Active Investors", value: "118", detail: "Licensed investors operating in EPZA", trend: "+9.4%", direction: "up", icon: GroupsOutlined, tone: "green" },
];

const normalizePermissionKey = (value = "") =>
  String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const DASHBOARD_COLUMN_OPTIONS = [
  { value: 2, label: "Extra Small" },
  { value: 3, label: "Small" },
  { value: 4, label: "Compact" },
  { value: 5, label: "Medium Small" },
  { value: 6, label: "Medium" },
  { value: 7, label: "Medium Large" },
  { value: 8, label: "Large" },
  { value: 9, label: "Extra Large" },
  { value: 10, label: "Wide" },
  { value: 12, label: "Full Width" },
];

const LEGACY_SIZE_SPANS = {
  small: 3,
  medium: 6,
  large: 8,
  full: 12,
};

const normalizeColumnSpan = (columnSpan, legacySize) => {
  const parsedColumnSpan = Number(columnSpan);
  return DASHBOARD_COLUMN_OPTIONS.some(
    (option) => option.value === parsedColumnSpan
  )
    ? parsedColumnSpan
    : LEGACY_SIZE_SPANS[legacySize] || 12;
};

const getLovOptions = (response) => {
  const options = response?.data?.data;
  return Array.isArray(options) ? options : [];
};

function DashboardWidgetLovFilters({
  applicationTypes,
  filters,
  isLoading,
  onChange,
  zones,
}) {
  return (
    <details className="dashboard-widget-lov">
      <summary title="Filter this card" aria-label="Filter this card">
        <FilterAltOutlined />
      </summary>
      <div className="dashboard-widget-lov__panel">
        <label>
          <span>Zone / Location</span>
          <select
            value={filters.zoneId}
            onChange={(event) => onChange("zoneId", event.target.value)}
            disabled={isLoading}
          >
            <option value="">All zones</option>
            {zones.map((zone) => (
              <option key={zone.id} value={String(zone.id)}>
                {zone.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Application Type</span>
          <select
            value={filters.applicationTypeId}
            onChange={(event) =>
              onChange("applicationTypeId", event.target.value)
            }
            disabled={isLoading}
          >
            <option value="">All application types</option>
            {applicationTypes.map((applicationType) => (
              <option key={applicationType.id} value={String(applicationType.id)}>
                {applicationType.name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </details>
  );
}

DashboardWidgetLovFilters.propTypes = {
  applicationTypes: PropTypes.array.isRequired,
  filters: PropTypes.shape({
    applicationTypeId: PropTypes.string,
    zoneId: PropTypes.string,
  }).isRequired,
  isLoading: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  zones: PropTypes.array.isRequired,
};

function SortableDashboardWidget({
  applicationTypes,
  filters,
  isFilterLovLoading,
  widgetKey,
  layout,
  isCustomizing,
  onColumnSpanChange,
  onFilterChange,
  showLovFilters = true,
  zones,
  children,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: widgetKey,
    disabled: !isCustomizing,
  });
  const columnSpan = layout?.columnSpan || 12;

  return (
    <div
      ref={setNodeRef}
      data-column-span={columnSpan}
      className={`dashboard-widget-shell${
        isCustomizing ? " dashboard-widget-shell--customizing" : ""
      }${isDragging ? " is-dragging" : ""}`}
      style={{
        order: layout?.displayOrder,
        gridColumn: `span ${columnSpan}`,
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {isCustomizing && (
        <div className="dashboard-widget-controls">
          <button
            type="button"
            className="dashboard-widget-drag-handle"
            aria-label="Drag to reorder widget"
            {...attributes}
            {...listeners}
          >
            &#x2630;
          </button>
          <label>
            <span>Width</span>
            <select
              value={columnSpan}
              onChange={(event) =>
                onColumnSpanChange(widgetKey, Number(event.target.value))
              }
            >
              {DASHBOARD_COLUMN_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} ({option.value})
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      {children}
      {showLovFilters && (
        <DashboardWidgetLovFilters
          applicationTypes={applicationTypes}
          filters={filters}
          isLoading={isFilterLovLoading}
          onChange={(filterName, value) =>
            onFilterChange(widgetKey, filterName, value)
          }
          zones={zones}
        />
      )}
    </div>
  );
}

SortableDashboardWidget.propTypes = {
  applicationTypes: PropTypes.array.isRequired,
  filters: PropTypes.shape({
    applicationTypeId: PropTypes.string,
    zoneId: PropTypes.string,
  }).isRequired,
  isFilterLovLoading: PropTypes.bool.isRequired,
  widgetKey: PropTypes.string.isRequired,
  layout: PropTypes.shape({
    displayOrder: PropTypes.number,
    columnSpan: PropTypes.number,
  }),
  isCustomizing: PropTypes.bool.isRequired,
  onColumnSpanChange: PropTypes.func.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  showLovFilters: PropTypes.bool,
  zones: PropTypes.array.isRequired,
  children: PropTypes.node.isRequired,
};

const defaultFilters = {
  period: "12-months",
  applicationType: "all",
  zone: "all",
};

const approvalQueue = [
  { abbreviation: "AM", authority: "Assistant Manager", pending: 18, approved: 12, rejected: 2, clarification: 4 },
  { abbreviation: "DM", authority: "Deputy Manager", pending: 14, approved: 10, rejected: 1, clarification: 3 },
  { abbreviation: "MGR", authority: "Manager", pending: 11, approved: 8, rejected: 2, clarification: 2 },
  { abbreviation: "GM", authority: "General Manager", pending: 8, approved: 6, rejected: 1, clarification: 2 },
  { abbreviation: "DIR", authority: "Director", pending: 6, approved: 4, rejected: 1, clarification: 1 },
  { abbreviation: "CHR", authority: "Chairman", pending: 4, approved: 2, rejected: 2, clarification: 1 },
];

const applicantMarkets = [
  {
    label: "Exports",
    shortLabel: "EX",
    value: "USD 48.6M",
    percentage: 82,
    paymentLabel: "Growth vs last year",
    paymentAmount: "+14.2%",
    color: "#25a95b",
  },
  {
    label: "Local (DTA) Sales",
    shortLabel: "DTA",
    value: "USD 10.4M",
    percentage: 18,
    paymentLabel: "Growth vs last year",
    paymentAmount: "+6.8%",
    color: "#2d83da",
  },
];

const internationalCountries = [
  ["China", "USD 12.4M"],
  ["UAE", "USD 8.1M"],
  ["Turkey", "USD 6.7M"],
  ["Saudi Arabia", "USD 5.2M"],
  ["United Kingdom", "USD 4.0M"],
];

const correspondenceAttention = [
  { type: "Shortcoming Notice", issued: 48, received: 31, awaiting: 17, progress: 65, tone: "gold" },
  { type: "General Correspondence", issued: 36, received: 29, awaiting: 7, progress: 81, tone: "blue" },
  { type: "Additional Documents", issued: 54, received: 38, awaiting: 16, progress: 70, tone: "gold" },
];

const stageDistribution = [
  { label: "Application Info", value: 38, color: "#23408e" },
  { label: "Initial Scrutiny", value: 54, color: "#4f75cf" },
  { label: "Additional Documents", value: 22, color: "#7794d9" },
  { label: "Shortcoming Correspondence", value: 18, color: "#e28b39" },
  { label: "General Notice", value: 12, color: "#b56f32" },
  { label: "Recommendation", value: 62, color: "#d6a521" },
  { label: "Provisional Agreement", value: 48, color: "#8f7620" },
  { label: "Payment & Invoice", value: 32, color: "#34a853" },
  { label: "Final Agreement", value: 56, color: "#7cc98f" },
];

const recentActivities = [
  { title: "License agreement executed", application: "IP-2026-00000015", company: "Salman Sports", time: "10 min ago", color: "#2ca35c", stage: "Final Agreement" },
  { title: "Final approval issued", application: "IP-2026-00000005", company: "Shan Garments", time: "42 min ago", color: "#2ca35c", stage: "Final Agreement" },
  { title: "Payment verified", application: "IP-2026-00000016", company: "M. Ali Arslan", time: "1 hr ago", color: "#4e8fd3", stage: "Payment Verification" },
  { title: "Plot allotted — Phase II, Plot 47", application: "IP-2026-00000011", company: "Zamzam Pharma", time: "2 hrs ago", color: "#d6a12c", stage: "Provisional Agreement" },
  { title: "Recommendation forwarded to GM", application: "IP-2026-00000018", company: "Indus Polymers", time: "3 hrs ago", color: "#3159b5", stage: "Recommendation" },
  { title: "Shortcoming notice issued", application: "IP-2026-00000019", company: "Qazi Surgical", time: "5 hrs ago", color: "#e58127", stage: "Shortcoming Correspondence" },
  { title: "Scrutiny completed", application: "IP-2026-00000017", company: "Gwadar Marine", time: "Yesterday", color: "#3159b5", stage: "Initial Scrutiny" },
  { title: "Application submitted", application: "IP-2026-00000020", company: "Usman Yousuf", time: "Yesterday", color: "#203b78", stage: "Application Info" },
];

const committedExports = 10.53;
const actualExports = 10.11;
const surplusDeficit = Number((actualExports - committedExports).toFixed(2));
const exportCommitment = [
  { month: "26-Jan", committed: 720, actual: 680 },
  { month: "26-Feb", committed: 760, actual: 780 },
  { month: "26-Mar", committed: 800, actual: 745 },
  { month: "26-Apr", committed: 820, actual: 790 },
  { month: "26-May", committed: 850, actual: 870 },
  { month: "26-Jun", committed: 880, actual: 835 },
  { month: "26-Jul", committed: 900, actual: 930 },
  { month: "26-Aug", committed: 920, actual: 895 },
  { month: "26-Sep", committed: 940, actual: 910 },
  { month: "26-Oct", committed: 960, actual: 980 },
  { month: "26-Nov", committed: 980, actual: 955 },
  { month: "26-Dec", committed: 1000, actual: 740 },
].map((item) => ({ ...item, surplusDeficit: item.actual - item.committed }));

const exportTrendGroups = [
  {
    id: "country",
    tabLabel: "Country Wise",
    title: "Export Trend — Country Wise",
    subtitle: "Consignments and revenue by destination",
    items: [["USA", 84, 12.6], ["UAE", 72, 10.8], ["Saudi Arabia", 58, 8.2], ["Malaysia", 44, 6.5]],
  },
  {
    id: "commodity",
    tabLabel: "Commodity Wise",
    title: "Export Trend — Commodity Wise",
    subtitle: "Performance across leading commodities",
    items: [["Used Clothing", 96, 14.2], ["Mobile", 82, 12.8], ["Food", 68, 9.6], ["Games", 42, 5.1]],
  },
  {
    id: "zone",
    tabLabel: "Zone Wise",
    title: "Export Trend — Zone Wise",
    subtitle: "Export activity across EPZA zones",
    items: [["KEPZ", 124, 22.4], ["MEPZ", 78, 12.6], ["Sialkot EPZ", 63, 9.8], ["Risalpur EPZ", 49, 7.3], ["Gujranwala EPZ", 31, 4.4]],
  },
];

const exporterColors = ["#23408e", "#3159b5", "#5279ce", "#7794d9", "#2f9e61", "#6ebf8d", "#d6a521", "#e4b94f", "#e58127", "#b56f32"];
const revenueCollectionMonthly = [
  { period: "Jan", newAllotment: 24, transfer: 13, expansion: 8 },
  { period: "Feb", newAllotment: 27, transfer: 14, expansion: 9 },
  { period: "Mar", newAllotment: 29, transfer: 15, expansion: 10 },
  { period: "Apr", newAllotment: 26, transfer: 14, expansion: 11 },
  { period: "May", newAllotment: 31, transfer: 16, expansion: 12 },
  { period: "Jun", newAllotment: 28, transfer: 15, expansion: 11 },
  { period: "Jul", newAllotment: 33, transfer: 17, expansion: 13 },
  { period: "Aug", newAllotment: 35, transfer: 18, expansion: 14 },
  { period: "Sep", newAllotment: 32, transfer: 17, expansion: 13 },
  { period: "Oct", newAllotment: 37, transfer: 19, expansion: 15 },
  { period: "Nov", newAllotment: 39, transfer: 21, expansion: 16 },
  { period: "Dec", newAllotment: 42, transfer: 22, expansion: 18 },
];
const revenueCollectionYearly = [
  { period: "2017", newAllotment: 118, transfer: 62, expansion: 38 },
  { period: "2018", newAllotment: 136, transfer: 71, expansion: 44 },
  { period: "2019", newAllotment: 151, transfer: 79, expansion: 49 },
  { period: "2020", newAllotment: 143, transfer: 76, expansion: 47 },
  { period: "2021", newAllotment: 164, transfer: 86, expansion: 55 },
  { period: "2022", newAllotment: 182, transfer: 96, expansion: 64 },
  { period: "2023", newAllotment: 224, transfer: 118, expansion: 81 },
  { period: "2024", newAllotment: 268, transfer: 137, expansion: 105 },
  { period: "2025", newAllotment: 315, transfer: 164, expansion: 132 },
  { period: "2026", newAllotment: 362, transfer: 191, expansion: 158 },
];
const revenueCollectionSeries = [
  { key: "newAllotment", label: "New Allotment", color: "#3159b5" },
  { key: "transfer", label: "Transfer", color: "#d6a521" },
  { key: "expansion", label: "Expansion", color: "#2f9e61" },
];
const highestExporters = [
  ["Al Noor Textiles", 18.4], ["Prime Engineering", 15.8], ["National Exports", 13.2], ["Safa Industries", 11.7], ["Shan Garments", 9.6],
  ["Indus Polymers", 8.4], ["Zamzam Pharma", 7.6], ["Salman Sports", 6.9], ["Qazi Surgical", 5.8], ["Gwadar Marine", 4.7],
];
const lowestExporters = [
  ["Nova Traders", 0.92], ["Pak Devices", 0.81], ["Delta Foods", 0.73], ["Metro Games", 0.65], ["Crescent Works", 0.58],
  ["Rising Apparel", 0.49], ["Coastal Craft", 0.42], ["Unity Parts", 0.34], ["Apex Goods", 0.27], ["Blue Star", 0.19],
];
const zeroExportUnits = [
  ["Pak Industrial Solutions", "KEPZ", 11], ["Eastern Components", "MEPZ", 9], ["Modern Sports Works", "Sialkot EPZ", 8],
  ["Frontier Textiles", "Risalpur EPZ", 7], ["Gujranwala Tools", "Gujranwala EPZ", 6], ["Coastal Foods", "KEPZ", 5],
];

function ExportCommitmentChart() {
  const signedSurplusDeficit = `${surplusDeficit < 0 ? "-" : "+"}USD ${Math.abs(surplusDeficit).toFixed(2)}M`;
  const tooltipFormatter = (value, name) => [`USD ${Math.abs(value).toLocaleString()}K`, name === "surplusDeficit" ? "Sur/Dep" : name.charAt(0).toUpperCase() + name.slice(1)];
  const legendFormatter = (value) => value === "surplusDeficit" ? "Sur/Dep" : value.charAt(0).toUpperCase() + value.slice(1);
  return (
    <article className="analytics-panel export-panel export-panel--commitment">
      <div className="analytics-panel-header analytics-panel-header--compact">
        <div><span className="analytics-panel-kicker"><TrendingUpRounded /> Export performance</span><h2>Committed vs Actual Exports</h2><p>Monthly export commitments compared with realized exports</p></div>
        <label className="export-unit-select"><span>Investment Unit</span><select defaultValue="all"><option value="all">All active units</option><option>Al Noor Textiles</option><option>Prime Engineering</option><option>National Exports</option></select></label>
      </div>
      <div className="export-summary-row">
        <div><span>Committed</span><strong>USD {committedExports.toFixed(2)}M</strong></div>
        <div><span>Actual</span><strong>USD {actualExports.toFixed(2)}M</strong></div>
        <div className={surplusDeficit < 0 ? "is-negative" : "is-positive"}><span>Sur/Dep</span><strong>{signedSurplusDeficit}</strong></div>
      </div>
      <div className="export-recharts-wrap" aria-label="Bar chart comparing monthly committed exports, actual exports and surplus or deficit">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={exportCommitment} margin={{ top: 12, right: 16, left: 0, bottom: 8 }} barGap={2}>
            <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical />
            <XAxis dataKey="month" tick={{ fill: "#63738a", fontSize: 10 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
            <YAxis domain={[-300, 1100]} ticks={[-300, -200, -100, 0, 200, 400, 600, 800, 1000]} width={48} tick={{ fill: "#63738a", fontSize: 10 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
            <Tooltip formatter={tooltipFormatter} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} cursor={{ fill: "rgba(49, 89, 181, 0.04)" }} />
            <Legend formatter={legendFormatter} wrapperStyle={{ fontSize: 10, paddingTop: 12 }} />
            <ReferenceLine y={0} stroke="#7d8999" strokeWidth={1.5} />
            <Bar dataKey="committed" fill="#d6a521" radius={[4, 4, 0, 0]} maxBarSize={24} />
            <Bar dataKey="actual" fill="#3159b5" radius={[4, 4, 0, 0]} maxBarSize={24} />
            <Bar dataKey="surplusDeficit" name="Sur/Dep" maxBarSize={24}>
              {exportCommitment.map((entry) => (
                <Cell key={entry.month} fill={entry.surplusDeficit < 0 ? "#cf3b49" : "#2f9e61"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}

function ExportTrendChart() {
  const [activeTrend, setActiveTrend] = useState("country");
  const group = exportTrendGroups.find((item) => item.id === activeTrend) || exportTrendGroups[0];
  const chartData = group.items.map(([name, consignments, revenue]) => ({ name, consignments, revenue }));
  const tooltipFormatter = (value, name) => [name === "revenue" ? `USD ${value}M` : value, name === "revenue" ? "Revenue USD" : "Consignments"];
  const legendFormatter = (value) => value === "revenue" ? "Revenue USD" : "Consignments";

  return (
    <article className="analytics-panel export-panel export-panel--trend">
      <div className="analytics-panel-header analytics-panel-header--compact export-trend-header">
        <div><span className="analytics-panel-kicker">Export trend</span><h2>{group.title}</h2><p>{group.subtitle}</p></div>
        <div className="export-trend-tabs" role="tablist" aria-label="Export trend breakdown">
          {exportTrendGroups.map((item) => (
            <button type="button" role="tab" aria-selected={activeTrend === item.id} className={activeTrend === item.id ? "is-active" : ""} onClick={() => setActiveTrend(item.id)} key={item.id}>
              {item.tabLabel}
            </button>
          ))}
        </div>
      </div>
      <div className="export-trend-chart" aria-label={`${group.tabLabel} vertical bar chart`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 12, right: 10, left: 0, bottom: 12 }} barGap={4}>
            <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical={false} />
            <XAxis dataKey="name" interval={0} height={58} tick={{ fill: "#63738a", fontSize: 10 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
            <YAxis yAxisId="consignments" orientation="left" width={42} tick={{ fill: "#3159b5", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="revenue" orientation="right" width={52} tickFormatter={(value) => `$${value}M`} tick={{ fill: "#2f9e61", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip formatter={tooltipFormatter} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} cursor={{ fill: "rgba(49, 89, 181, 0.04)" }} />
            <Legend formatter={legendFormatter} wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />
            <Bar yAxisId="consignments" dataKey="consignments" fill="#3159b5" radius={[5, 5, 0, 0]} maxBarSize={42} />
            <Bar yAxisId="revenue" dataKey="revenue" fill="#2f9e61" radius={[5, 5, 0, 0]} maxBarSize={42} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}

function ZoneTrendMultiChartWidget() {
  const [breakdown, setBreakdown] = useState("zone");
  const [metric, setMetric] = useState("consignments");
  const activeGroup = exportTrendGroups.find((group) => group.id === breakdown) || exportTrendGroups[2];
  const chartData = activeGroup.items.map(([name, consignments, revenue], index) => ({
    name,
    consignments,
    revenue,
    value: metric === "consignments" ? consignments : revenue,
    color: exporterColors[index],
  }));
  const metricLabel = metric === "consignments" ? "Consignments" : "Revenue USD";
  const seriesColor = metric === "consignments" ? "#3159b5" : "#2f9e61";
  const valueFormatter = (value) => metric === "consignments" ? value : `USD ${value}M`;
  const axisFormatter = (value) => metric === "consignments" ? value : `$${value}M`;

  return (
    <article className="analytics-panel export-panel export-panel--zone-comparison">
      <div className="analytics-panel-header analytics-panel-header--compact zone-comparison-header">
        <div><span className="analytics-panel-kicker">Export trend</span><h2>{activeGroup.title}</h2><p>Same {activeGroup.tabLabel.toLowerCase()} data compared across three chart representations</p></div>
        <div className="zone-comparison-controls">
          <div className="zone-comparison-breakdown-tabs" role="tablist" aria-label="Export trend breakdown">
            {exportTrendGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={breakdown === group.id}
                className={breakdown === group.id ? "is-active" : ""}
                onClick={() => setBreakdown(group.id)}
              >
                {group.tabLabel}
              </button>
            ))}
          </div>
          <div className="zone-comparison-metric-tabs" role="tablist" aria-label="Export trend metric">
          <button type="button" role="tab" aria-selected={metric === "consignments"} className={metric === "consignments" ? "is-active" : ""} onClick={() => setMetric("consignments")}>Consignments</button>
          <button type="button" role="tab" aria-selected={metric === "revenue"} className={metric === "revenue" ? "is-active" : ""} onClick={() => setMetric("revenue")}>Revenue USD</button>
          </div>
        </div>
      </div>
      <div className="zone-comparison-grid">
        <section className="zone-comparison-chart-card">
          <div><span>Bar chart</span><h3>{metricLabel} — {activeGroup.tabLabel}</h3></div>
          <div className="zone-comparison-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 6, bottom: 8, left: 0 }}>
                <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical={false} />
                <XAxis dataKey="name" interval={0} tick={{ fill: "#63738a", fontSize: 9 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
                <YAxis width={42} tickFormatter={axisFormatter} tick={{ fill: "#63738a", fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => [valueFormatter(value), metricLabel]} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} />
                <Bar dataKey="value" fill={seriesColor} radius={[5, 5, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="zone-comparison-chart-card">
          <div><span>Pie chart</span><h3>{metricLabel} share</h3></div>
          <div className="zone-comparison-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="78%" paddingAngle={1} labelLine={false} label={renderExporterPieLabel}>
                  {chartData.map((item) => <Cell key={item.name} fill={item.color} stroke="var(--analytics-surface)" strokeWidth={2} />)}
                </Pie>
                <Tooltip formatter={(value, _name, entry) => [valueFormatter(value), entry.payload.name]} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="zone-comparison-chart-card">
          <div><span>Line chart</span><h3>{metricLabel} pattern</h3></div>
          <div className="zone-comparison-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 12, bottom: 8, left: 0 }}>
                <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical={false} />
                <XAxis dataKey="name" interval={0} tick={{ fill: "#63738a", fontSize: 9 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
                <YAxis width={42} tickFormatter={axisFormatter} tick={{ fill: "#63738a", fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => [valueFormatter(value), metricLabel]} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} />
                <Line type="monotone" dataKey="value" stroke={seriesColor} strokeWidth={3} dot={{ r: 4, fill: "var(--analytics-surface)", strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </article>
  );
}

function RevenueCollectionChart() {
  const [periodView, setPeriodView] = useState("monthly");
  const sourceData =
    periodView === "monthly"
      ? revenueCollectionMonthly
      : revenueCollectionYearly;
  const chartData = sourceData.map((item) => ({
    ...item,
    total: revenueCollectionSeries.reduce(
      (sum, currentSeries) => sum + item[currentSeries.key],
      0
    ),
  }));
  const latestTotal = chartData.at(-1)?.total || 0;
  const previousTotal = chartData.at(-2)?.total || 0;
  const yearlyGrowth = previousTotal
    ? ((latestTotal - previousTotal) / previousTotal) * 100
    : 0;

  return (
    <article className="analytics-panel revenue-collection-panel">
      <div className="analytics-panel-header analytics-panel-header--compact revenue-collection-header">
        <div>
          <span className="analytics-panel-kicker">
            <PaymentsOutlined /> Revenue
          </span>
          <h2>
            Revenue Collection by {periodView === "monthly" ? "Month" : "Year"}
          </h2>
          <p>
            {periodView === "monthly"
              ? "Twelve-month collection trend across application types and EPZA zones"
              : "Ten-year collection trend across application types and EPZA zones"}
          </p>
        </div>
        <div
          className="revenue-breakdown-tabs"
          role="tablist"
          aria-label="Revenue collection period"
        >
          <button
            type="button"
            role="tab"
            aria-selected={periodView === "monthly"}
            className={periodView === "monthly" ? "is-active" : ""}
            onClick={() => setPeriodView("monthly")}
          >
            Monthly (12)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={periodView === "yearly"}
            className={periodView === "yearly" ? "is-active" : ""}
            onClick={() => setPeriodView("yearly")}
          >
            Yearly (10)
          </button>
        </div>
      </div>

      <div className="revenue-collection-summary">
        <div>
          <span>{periodView === "monthly" ? "December Collection" : "2026 Collection"}</span>
          <strong>PKR {latestTotal.toLocaleString()}M</strong>
        </div>
        <div>
          <span>{periodView === "monthly" ? "Month-on-month growth" : "Year-on-year growth"}</span>
          <strong className="is-positive">+{yearlyGrowth.toFixed(1)}%</strong>
        </div>
        <div>
          <span>Visible periods</span>
          <strong>{periodView === "monthly" ? "12 Months" : "10 Years"}</strong>
        </div>
      </div>

      <div
        className="revenue-collection-chart"
        aria-label={`Stacked area chart of ${periodView} revenue collection`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{ top: 18, right: 22, left: 4, bottom: 6 }}
          >
            <defs>
              {revenueCollectionSeries.map((item) => (
                <linearGradient
                  key={item.key}
                  id={`revenue-${item.key}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor={item.color} stopOpacity={0.72} />
                  <stop offset="95%" stopColor={item.color} stopOpacity={0.14} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical={false} />
            <XAxis
              dataKey="period"
              tick={{ fill: "#63738a", fontSize: 11 }}
              axisLine={{ stroke: "#cfd7e3" }}
              tickLine={false}
            />
            <YAxis
              width={56}
              tickFormatter={(value) => `${value}M`}
              tick={{ fill: "#63738a", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value, name) => [
                `PKR ${Number(value).toLocaleString()}M`,
                revenueCollectionSeries.find((item) => item.key === name)?.label || "Total",
              ]}
              labelFormatter={(period) =>
                periodView === "monthly" ? `${period} 2026` : `Year ${period}`
              }
              contentStyle={{
                border: "1px solid #dfe6ef",
                borderRadius: 10,
                fontSize: 11,
              }}
            />
            <Legend
              formatter={(value) =>
                revenueCollectionSeries.find((item) => item.key === value)?.label || value
              }
              wrapperStyle={{ fontSize: 10, paddingTop: 12 }}
            />
            {revenueCollectionSeries.map((item) => (
              <Area
                key={item.key}
                type="monotone"
                dataKey={item.key}
                stackId="revenue"
                stroke={item.color}
                strokeWidth={2}
                fill={`url(#revenue-${item.key})`}
              />
            ))}
            <Line
              type="monotone"
              dataKey="total"
              name="Total"
              stroke="#17233c"
              strokeWidth={3}
              dot={{ r: 4, fill: "#fff", strokeWidth: 2 }}
              activeDot={{ r: 6 }}
              legendType="none"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}

function renderExporterPieLabel({
  cx = 0,
  cy = 0,
  midAngle = 0,
  innerRadius = 0,
  outerRadius = 0,
  percent = 0,
}) {
  const radian = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.58;
  const x = cx + radius * Math.cos(-midAngle * radian);
  const y = cy + radius * Math.sin(-midAngle * radian);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

function ExporterPortfolioChart() {
  const [portfolioView, setPortfolioView] = useState("highest");
  const [portfolioYear, setPortfolioYear] = useState("2026");
  const [portfolioCriteria, setPortfolioCriteria] = useState("export-value");
  const items = portfolioView === "highest" ? highestExporters : lowestExporters;
  const total = items.reduce((sum, [, value]) => sum + value, 0);
  const chartData = items.map(([name, value], index) => ({ name, value, color: exporterColors[index] }));

  return (
    <article className="analytics-panel export-panel export-panel--exporters">
      <div className="analytics-panel-header analytics-panel-header--compact exporter-portfolio-header">
        <div><span className="analytics-panel-kicker">Exporter portfolio</span><h2>Top 10 Exporters</h2><p>{portfolioView === "highest" ? "Highest" : "Lowest"} annual export value · {portfolioYear}</p></div>
        <div className="exporter-controls">
          <div className="exporter-view-tabs" role="tablist" aria-label="Exporter ranking view">
            <button type="button" role="tab" aria-selected={portfolioView === "highest"} className={portfolioView === "highest" ? "is-active" : ""} onClick={() => setPortfolioView("highest")}>Highest</button>
            <button type="button" role="tab" aria-selected={portfolioView === "lowest"} className={portfolioView === "lowest" ? "is-active" : ""} onClick={() => setPortfolioView("lowest")}>Lowest</button>
          </div>
          <label><span>Criteria</span><select value={portfolioCriteria} onChange={(event) => setPortfolioCriteria(event.target.value)}><option value="export-value">Export Value</option><option value="export-share">Export Share</option></select></label>
          <label><span>Year</span><select value={portfolioYear} onChange={(event) => setPortfolioYear(event.target.value)}><option>2026</option><option>2025</option><option>2024</option></select></label>
        </div>
      </div>
      <div className="exporter-active-layout">
        <div className="exporter-active-chart" aria-label={`Top 10 exporters ${portfolioView} pie chart with customized percentage labels`}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 24, right: 42, bottom: 34, left: 42 }}>
              <Pie data={chartData} cx="50%" cy="50%" outerRadius="78%" dataKey="value" nameKey="name" paddingAngle={1} labelLine={false} label={renderExporterPieLabel}>
                {chartData.map((entry) => <Cell key={entry.name} fill={entry.color} stroke="var(--analytics-surface)" strokeWidth={2} />)}
              </Pie>
              <Tooltip formatter={(value, _name, entry) => [`USD ${Number(value).toFixed(2)}M`, entry.payload.name]} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="exporter-total"><span>Total export value</span><strong>USD {total.toFixed(2)}M</strong></div>
        </div>
        <div className="exporter-rank-list">
          {items.map(([name, value], index) => (
            <div key={name}>
              <i style={{ backgroundColor: exporterColors[index] }} />
              <span>{index + 1}. {name}</span>
              <strong>${value}M <small>{((value / total) * 100).toFixed(1)}%</small></strong>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function ZeroExportUnitsCard() {
  const [zoneFilter, setZoneFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const durationMatches = (months) => {
    if (durationFilter === "1-3") return months >= 1 && months <= 3;
    if (durationFilter === "4-6") return months >= 4 && months <= 6;
    if (durationFilter === "7-9") return months >= 7 && months <= 9;
    if (durationFilter === "10-12") return months >= 10 && months <= 12;
    return true;
  };
  const chartData = zeroExportUnits
    .map(([unit, zone, months]) => ({ unit, zone, months }))
    .filter((item) => (zoneFilter === "all" || item.zone === zoneFilter) && durationMatches(item.months));
  const barColor = (months) => months >= 10 ? "#c53f4d" : months >= 7 ? "#d95b3d" : months >= 4 ? "#e58127" : "#e4a11b";
  return (
    <article className="analytics-panel export-panel export-panel--zero">
      <div className="analytics-panel-header analytics-panel-header--compact zero-export-header">
        <div><span className="analytics-panel-kicker">Attention required</span><h2>Active Units with Zero Exports</h2><p>Operational units reporting no exports during the indicated period</p></div>
        <div className="zero-export-header-actions">
          <div className="zero-export-filters">
            <label><span>Zone / Location</span><select value={zoneFilter} onChange={(event) => setZoneFilter(event.target.value)}><option value="all">All zones</option><option>KEPZ</option><option>MEPZ</option><option>Sialkot EPZ</option><option>Risalpur EPZ</option><option>Gujranwala EPZ</option></select></label>
            <label><span>Zero Export Duration</span><select value={durationFilter} onChange={(event) => setDurationFilter(event.target.value)}><option value="all">All durations</option><option value="1-3">1–3 months</option><option value="4-6">4–6 months</option><option value="7-9">7–9 months</option><option value="10-12">10–12 months</option></select></label>
          </div>
          <span className="analytics-alert-chip">{chartData.length} {chartData.length === 1 ? "unit" : "units"}</span>
        </div>
      </div>
      <div className="zero-export-chart" aria-label="Filtered bar chart of active units with zero exports by number of months">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 6, right: 28, bottom: 12, left: 10 }}>
              <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" horizontal={false} />
              <XAxis type="number" domain={[0, 12]} ticks={[0, 2, 4, 6, 8, 10, 12]} tick={{ fill: "#63738a", fontSize: 10 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} label={{ value: "Months with zero exports", position: "insideBottom", offset: -8, fill: "#63738a", fontSize: 10 }} />
              <YAxis type="category" dataKey="unit" width={155} tick={{ fill: "var(--analytics-text)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`${value} months`, "Zero exports"]} labelFormatter={(unit) => chartData.find((item) => item.unit === unit)?.zone || unit} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} cursor={{ fill: "rgba(197, 63, 77, 0.05)" }} />
              <Bar dataKey="months" radius={[0, 6, 6, 0]} maxBarSize={30}>
                {chartData.map((item) => <Cell key={item.unit} fill={barColor(item.months)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="zero-export-empty">No units match the selected filters.</div>}
      </div>
    </article>
  );
}

function TrendChart() {
  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  const received = [18, 22, 19, 27, 24, 31, 14, 26, 37, 48, 58, 64];
  const approved = [9, 11, 10, 14, 12, 17, 8, 13, 18, 22, 27, 36];
  const chartData = months.map((month, index) => ({ month, received: received[index], approved: approved[index] }));

  return (
    <div className="analytics-trend-chart" aria-label="Simple bar chart comparing monthly received and approved applications">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 6 }} barGap={3}>
          <CartesianGrid strokeDasharray="4 5" stroke="#e3e9f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "#63738a", fontSize: 10 }} axisLine={{ stroke: "#cfd7e3" }} tickLine={false} />
          <YAxis domain={[0, 80]} ticks={[0, 20, 40, 60, 80]} width={36} tick={{ fill: "#63738a", fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(value, name) => [value, name === "received" ? "Received" : "Approved"]} contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }} cursor={{ fill: "rgba(49, 89, 181, 0.04)" }} />
          <Legend formatter={(value) => value === "received" ? "Received" : "Approved"} wrapperStyle={{ fontSize: 10, paddingTop: 10 }} />
          <Bar dataKey="received" fill="#d8a431" radius={[5, 5, 0, 0]} maxBarSize={28} />
          <Bar dataKey="approved" fill="#3159b5" radius={[5, 5, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function Dashboard({
  view = "",
  menuSubcategory = "",
  menuModuleId,
}) {
  const { themeMode } = useTheme();
  const queryClient = useQueryClient();
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [savedLayout, setSavedLayout] = useState([]);
  const [draftLayout, setDraftLayout] = useState([]);
  const [widgetFilters, setWidgetFilters] = useState({});
  const [layoutMessage, setLayoutMessage] = useState("");
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const {
    data: dashboardMenuResponse,
    isLoading: areDashboardMenusLoading,
    isError: dashboardMenusError,
  } = useQuery({
    queryKey: ["dashboard-menus", menuSubcategory, menuModuleId],
    queryFn: () =>
      getDashboardMenus({
        subcategory: menuSubcategory,
        moduleId: menuModuleId,
      }),
    enabled: Boolean(menuSubcategory),
    refetchOnWindowFocus: false,
  });
  const {
    data: dashboardZonesResponse,
    isLoading: areDashboardZonesLoading,
  } = useQuery({
    queryKey: ["dashboard-zones"],
    queryFn: getDashboardZones,
    enabled: !view,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const {
    data: dashboardApplicationTypesResponse,
    isLoading: areDashboardApplicationTypesLoading,
  } = useQuery({
    queryKey: ["dashboard-application-types"],
    queryFn: () => getDashboardApplicationTypes(),
    enabled: !view,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [, setAppliedFilters] = useState(defaultFilters);
  const [selectedStage, setSelectedStage] = useState("");
  const dashboardView = view;
  const dashboardMenus = useMemo(() => {
    const menus = dashboardMenuResponse?.data?.data;
    return (Array.isArray(menus) ? menus : []).filter(
      (menu) =>
        menu?.active === true &&
        menu?.view === true &&
        menu?.viewPermission === true
    );
  }, [dashboardMenuResponse]);
  const dashboardZones = useMemo(
    () => getLovOptions(dashboardZonesResponse),
    [dashboardZonesResponse]
  );
  const dashboardApplicationTypes = useMemo(
    () => getLovOptions(dashboardApplicationTypesResponse),
    [dashboardApplicationTypesResponse]
  );
  const isDashboardFilterLovLoading =
    areDashboardZonesLoading || areDashboardApplicationTypesLoading;

  useEffect(() => {
    if (isCustomizing) return;

    const nextLayout = dashboardMenus
      .map((menu, index) => ({
        menuId: menu.id,
        key: normalizePermissionKey(menu.name || menu.alias),
        displayOrder: menu.displayOrder ?? menu.menuSort ?? index + 1,
        columnSpan: normalizeColumnSpan(menu.columnSpan, menu.size),
      }))
      .sort(
        (first, second) =>
          first.displayOrder - second.displayOrder ||
          first.menuId - second.menuId
      )
      .map((widget, index) => ({ ...widget, displayOrder: index + 1 }));

    setSavedLayout(nextLayout);
    setDraftLayout(nextLayout);
  }, [dashboardMenus, isCustomizing]);

  const dashboardPermissionKeys = useMemo(() => {
    if (!menuSubcategory) return null;
    return new Set(
      dashboardMenus
        .flatMap((menu) => [menu?.name, menu?.alias])
        .filter(Boolean)
        .map(normalizePermissionKey)
    );
  }, [dashboardMenus, menuSubcategory]);
  const canViewDashboardMenu = (permissionKey) =>
    dashboardPermissionKeys === null ||
    dashboardPermissionKeys.has(normalizePermissionKey(permissionKey));
  const visibleKpis = kpis.filter((kpi) =>
    canViewDashboardMenu(kpi.permissionKey)
  );
  const canViewApplicationTrend = canViewDashboardMenu("Application_Trend");
  const canViewApplicationsByStage = canViewDashboardMenu(
    "Applications_by_Stage"
  );
  const primaryWidgetCount =
    Number(canViewApplicationTrend) + Number(canViewApplicationsByStage);
  const canViewApprovalQueue = canViewDashboardMenu(
    "Approval_Queue_by_Authority"
  );
  const canViewRecentActivity = canViewDashboardMenu("Recent_Activity");
  const canViewExportTrends = canViewDashboardMenu("Export_Trends");
  const canViewCorrespondence = canViewDashboardMenu(
    "Needs_Attention_Notices_Correspondence"
  );
  const canViewRevenueCollection = canViewDashboardMenu(
    "Revenue_Collection"
  );
  const businessWidgetCount = [
    canViewApprovalQueue,
    canViewRecentActivity,
    canViewExportTrends,
    canViewCorrespondence,
    canViewRevenueCollection,
  ].filter(Boolean).length;
  const exportWidgetPermissions = {
    commitment: canViewDashboardMenu("Committed_vs_Actual_Exports"),
    trend: canViewDashboardMenu("Export_Trend_Country_Wise"),
    exporters: canViewDashboardMenu("Top_10_Exporters"),
    zeroExports: canViewDashboardMenu("Active_Units_with_Zero_Exports"),
    zoneTrend: canViewDashboardMenu("Export_Trend_Zone_Wise"),
  };
  const hasExportWidgets = Object.values(exportWidgetPermissions).some(Boolean);
  const hasVisibleDashboardWidgets =
    visibleKpis.length > 0 ||
    primaryWidgetCount > 0 ||
    businessWidgetCount > 0 ||
    hasExportWidgets;
  const activeLayout = isCustomizing ? draftLayout : savedLayout;
  const layoutByKey = useMemo(
    () => new Map(activeLayout.map((widget) => [widget.key, widget])),
    [activeLayout]
  );

  const saveLayoutMutation = useMutation({
    mutationFn: () =>
      saveDashboardLayout({
        subcategory: menuSubcategory,
        moduleId: menuModuleId,
        widgets: draftLayout.map(({ menuId, displayOrder, columnSpan }) => ({
          menuId,
          displayOrder,
          columnSpan,
        })),
      }),
    onSuccess: async () => {
      setSavedLayout(draftLayout);
      setLayoutMessage("Dashboard layout saved successfully.");
      await queryClient.invalidateQueries({
        queryKey: ["dashboard-menus", menuSubcategory, menuModuleId],
      });
      setIsCustomizing(false);
    },
    onError: (error) => {
      setLayoutMessage(
        error?.response?.data?.message || "Dashboard layout could not be saved."
      );
    },
  });

  const resetLayoutMutation = useMutation({
    mutationFn: () =>
      resetDashboardLayout({
        subcategory: menuSubcategory,
        moduleId: menuModuleId,
      }),
    onSuccess: async () => {
      setLayoutMessage("Dashboard layout reset successfully.");
      await queryClient.invalidateQueries({
        queryKey: ["dashboard-menus", menuSubcategory, menuModuleId],
      });
      setIsCustomizing(false);
    },
    onError: (error) => {
      setLayoutMessage(
        error?.response?.data?.message || "Dashboard layout could not be reset."
      );
    },
  });

  useEffect(() => {
    if (
      !layoutMessage ||
      saveLayoutMutation.isError ||
      resetLayoutMutation.isError
    ) {
      return undefined;
    }

    const dismissTimeout = window.setTimeout(() => {
      setLayoutMessage("");
    }, 3000);

    return () => window.clearTimeout(dismissTimeout);
  }, [
    layoutMessage,
    resetLayoutMutation.isError,
    saveLayoutMutation.isError,
  ]);

  const beginCustomization = () => {
    setDraftLayout(savedLayout);
    setLayoutMessage("");
    setIsCustomizing(true);
  };

  const cancelCustomization = () => {
    setDraftLayout(savedLayout);
    setLayoutMessage("");
    setIsCustomizing(false);
  };

  const handleDashboardDragEnd = ({ active, over }) => {
    if (!isCustomizing || !over || active.id === over.id) return;
    setDraftLayout((currentLayout) => {
      const sourceIndex = currentLayout.findIndex(
        (widget) => widget.key === active.id
      );
      const targetIndex = currentLayout.findIndex(
        (widget) => widget.key === over.id
      );
      if (sourceIndex < 0 || targetIndex < 0) return currentLayout;

      const nextLayout = arrayMove(currentLayout, sourceIndex, targetIndex);
      return nextLayout.map((widget, index) => ({
        ...widget,
        displayOrder: index + 1,
      }));
    });
  };

  const updateDashboardWidgetColumnSpan = (widgetKey, columnSpan) => {
    setDraftLayout((currentLayout) =>
      currentLayout.map((widget) =>
        widget.key === widgetKey
          ? {
              ...widget,
              columnSpan: normalizeColumnSpan(columnSpan),
            }
          : widget
      )
    );
  };

  const updateDashboardWidgetFilter = (widgetKey, filterName, value) => {
    setWidgetFilters((currentFilters) => ({
      ...currentFilters,
      [widgetKey]: {
        applicationTypeId: "",
        zoneId: "",
        ...currentFilters[widgetKey],
        [filterName]: value,
      },
    }));
  };

  const getWidgetLayout = (permissionKey) => {
    const widgetKey = normalizePermissionKey(permissionKey);
    return {
      applicationTypes: dashboardApplicationTypes,
      filters: widgetFilters[widgetKey] || {
        applicationTypeId: "",
        zoneId: "",
      },
      isFilterLovLoading: isDashboardFilterLovLoading,
      widgetKey,
      layout: layoutByKey.get(widgetKey),
      onFilterChange: updateDashboardWidgetFilter,
      zones: dashboardZones,
    };
  };
  const theme = createTheme({
    palette: { mode: themeMode === "dark" ? "dark" : "light" },
  });
  const filteredActivities = selectedStage
    ? recentActivities.filter((activity) => activity.stage === selectedStage)
    : recentActivities;

  const selectStage = (stage) => {
    setSelectedStage((current) => current === stage ? "" : stage);
  };

  const updateFilter = (event) => {
    const { name, value } = event.target;
    setDraftFilters((current) => ({ ...current, [name]: value }));
  };

  const resetFilters = () => {
    setDraftFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  if (dashboardView) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box className={`analytics-dashboard analytics-dashboard--${themeMode}`}>
          <InvestmentDashboardView view={dashboardView} />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        className={`analytics-dashboard analytics-dashboard--${themeMode}${
          menuSubcategory ? " analytics-dashboard--widget-grid" : ""
        }`}
      >
        <header className="analytics-page-header">
          <div className="analytics-page-heading">
            <span className="analytics-page-heading__eyebrow">
              Investment Promotion
            </span>
            <h1>Dashboard</h1>
            <p>Track applications across the completed Investment Promotion workflow.</p>
          </div>
          <div className="analytics-header-actions">
          <div className="analytics-header-meta">
            <span className="analytics-live-dot" />
            Updated 18 Nov 2026 · 10:30 PKT
          </div>
            {menuSubcategory && dashboardMenus.length > 0 && (
              <div className="dashboard-layout-actions">
                {isCustomizing ? (
                  <>
                    <button
                      type="button"
                      onClick={() => saveLayoutMutation.mutate()}
                      disabled={saveLayoutMutation.isPending}
                    >
                      {saveLayoutMutation.isPending ? "Saving..." : "Save layout"}
                    </button>
                    <button
                      type="button"
                      className="is-secondary"
                      onClick={cancelCustomization}
                      disabled={saveLayoutMutation.isPending}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={beginCustomization}>
                      Customize dashboard
                    </button>
                    <button
                      type="button"
                      className="is-secondary"
                      onClick={() => resetLayoutMutation.mutate()}
                      disabled={resetLayoutMutation.isPending}
                    >
                      {resetLayoutMutation.isPending
                        ? "Resetting..."
                        : "Reset layout"}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </header>

        {layoutMessage && (
          <div
            className={`dashboard-layout-message${
              saveLayoutMutation.isError || resetLayoutMutation.isError
                ? " is-error"
                : ""
            }`}
            role={
              saveLayoutMutation.isError || resetLayoutMutation.isError
                ? "alert"
                : "status"
            }
          >
            {layoutMessage}
          </div>
        )}

        <section className="analytics-filterbar analytics-filterbar--overview" aria-label="Investment dashboard filters">
          <label>
            Period
            <select name="period" value={draftFilters.period} onChange={updateFilter}>
              <option value="12-months">Last 12 months</option>
              <option value="6-months">Last 6 months</option>
              <option value="quarter">Current quarter</option>
              <option value="month">Current month</option>
            </select>
          </label>
          <label>
            Application Type
            <select name="applicationType" value={draftFilters.applicationType} onChange={updateFilter}>
              <option value="all">All application types</option>
              {dashboardApplicationTypes.map((applicationType) => (
                <option key={applicationType.id} value={String(applicationType.id)}>
                  {applicationType.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Zone / Location
            <select name="zone" value={draftFilters.zone} onChange={updateFilter}>
              <option value="all">All zones</option>
              {dashboardZones.map((zone) => (
                <option key={zone.id} value={String(zone.id)}>
                  {zone.name}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={() => setAppliedFilters(draftFilters)}>Apply</button>
          <button type="button" className="analytics-filterbar__reset" onClick={resetFilters}>Reset</button>
        </section>

        {menuSubcategory && areDashboardMenusLoading && (
          <div className="dashboard-permission-state" role="status">
            Loading permitted dashboard widgets...
          </div>
        )}
        {menuSubcategory && dashboardMenusError && (
          <div className="dashboard-permission-state dashboard-permission-state--error" role="alert">
            Dashboard permissions could not be loaded. Please try again.
          </div>
        )}
        {menuSubcategory &&
          !areDashboardMenusLoading &&
          !dashboardMenusError &&
          !hasVisibleDashboardWidgets && (
            <div className="dashboard-permission-state" role="status">
              No dashboard widgets are assigned to your account.
            </div>
          )}

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDashboardDragEnd}
        >
        <SortableContext
          items={activeLayout.map((widget) => widget.key)}
          strategy={rectSortingStrategy}
        >
        {visibleKpis.length > 0 && (
        <section className="analytics-kpi-grid" aria-label="Key performance indicators">
          {visibleKpis.map((kpi) => {
            const Icon = kpi.icon;
            const TrendIcon =
              kpi.direction === "up" ? ArrowUpwardRounded : ArrowDownwardRounded;

            return (
              <SortableDashboardWidget
                key={kpi.label}
                {...getWidgetLayout(kpi.permissionKey)}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
                showLovFilters={false}
              >
              <article
                className={`analytics-kpi-card analytics-kpi-card--${kpi.tone}`}
              >
                <div className="analytics-kpi-card__top">
                  <span className="analytics-kpi-icon">
                    <Icon />
                  </span>
                  <span
                    className={`analytics-trend analytics-trend--${kpi.direction}`}
                  >
                    <TrendIcon />
                    {kpi.trend}
                  </span>
                </div>
                <div className="analytics-kpi-card__content">
                  <div className="analytics-kpi-card__copy">
                    <h2>{kpi.label}</h2>
                    <p>{kpi.detail}</p>
                  </div>
                  <div className="analytics-kpi-value">{kpi.value}</div>
                </div>
              </article>
              </SortableDashboardWidget>
            );
          })}
        </section>
        )}

        {primaryWidgetCount > 0 && (
        <section className={`analytics-primary-grid analytics-primary-grid--count-${primaryWidgetCount}`}>
          {canViewApplicationTrend && (
          <SortableDashboardWidget
            {...getWidgetLayout("Application_Trend")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--trend">
            <div className="analytics-panel-header">
              <div>
                <span className="analytics-panel-kicker">
                  <TrendingUpRounded /> Performance
                </span>
                <h2>Application Trend</h2>
                <p>Monthly applications received versus approved</p>
              </div>
              <span className="analytics-period-chip">Last 12 months</span>
            </div>
            <div className="analytics-trend-insights" aria-label="Application trend performance indicators">
              <div>
                <span>Approval Rate</span>
                <strong>51%</strong>
                <small>197 of 388 applications approved</small>
              </div>
              <div>
                <span>Average Processing Time</span>
                <strong>6.8 days</strong>
                <small>Across completed applications</small>
              </div>
            </div>
            <TrendChart />
          </article>
          </SortableDashboardWidget>
          )}

          {canViewApplicationsByStage && (
          <SortableDashboardWidget
            {...getWidgetLayout("Applications_by_Stage")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--distribution">
            <div className="analytics-panel-header">
              <div>
                <span className="analytics-panel-kicker">
                  <DonutLargeRounded /> Portfolio
                </span>
                <h2>Applications by Stage</h2>
                <p>Click a stage to filter the work queue</p>
              </div>
            </div>
            <div className="analytics-distribution-content">
              <div className="analytics-donut analytics-donut--recharts" aria-label="342 total applications by workflow stage">
                <div className="analytics-donut__chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={stageDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius="58%"
                        outerRadius="88%"
                        dataKey="value"
                        nameKey="label"
                        paddingAngle={1}
                        onClick={(_, index) => selectStage(stageDistribution[index].label)}
                      >
                        {stageDistribution.map((item) => (
                          <Cell
                            key={item.label}
                            fill={item.color}
                            opacity={!selectedStage || selectedStage === item.label ? 1 : 0.35}
                            stroke="var(--analytics-surface)"
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value, _name, entry) => [`${value} applications`, entry.payload.label]}
                        contentStyle={{ border: "1px solid #dfe6ef", borderRadius: 10, fontSize: 11 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="analytics-donut__center">
                  <strong>342</strong>
                  <span>Total</span>
                </div>
              </div>
              <div className="analytics-legend">
                {stageDistribution.map((item) => (
                  <button type="button" className={`analytics-legend-row${selectedStage === item.label ? " is-active" : ""}`} onClick={() => selectStage(item.label)} key={item.label}>
                    <span
                      className="analytics-legend-swatch"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="analytics-legend-label">{item.label}</span>
                    <strong>{item.value}</strong>
                    <span className="analytics-legend-percent">{Math.round(item.value / 342 * 100)}%</span>
                  </button>
                ))}
              </div>
            </div>
          </article>
          </SortableDashboardWidget>
          )}
        </section>
        )}

        {businessWidgetCount > 0 && (
        <section className={`analytics-business-grid analytics-business-grid--count-${businessWidgetCount}`} aria-label="Approvals and applicant market summary">
          {canViewApprovalQueue && (
          <SortableDashboardWidget
            {...getWidgetLayout("Approval_Queue_by_Authority")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--approvals">
            <div className="analytics-panel-header analytics-panel-header--compact">
              <div>
                <span className="analytics-panel-kicker"><AccountBalanceOutlined /> Approvals</span>
                <h2>Approval Queue by Authority</h2>
                <p>61 pending &middot; 42 approved &middot; 9 rejected &middot; 13 clarification</p>
              </div>
              <div className="analytics-approval-legend" aria-label="Approval queue legend">
                <span><i className="is-pending" /> Pending</span>
                <span><i className="is-approved" /> Approved</span>
                <span><i className="is-rejected" /> Rejected</span>
                <span><i className="is-clarification" /> Clarification</span>
              </div>
            </div>
            <div className="analytics-approval-list">
              {approvalQueue.map((item) => {
                const total = item.pending + item.approved + item.rejected + item.clarification;
                return (
                  <div className="analytics-approval-row" key={item.authority}>
                    <span className="analytics-authority-avatar">{item.abbreviation}</span>
                    <div className="analytics-authority-content">
                      <div><strong>{item.authority}</strong><span>{total}</span></div>
                      <div className="analytics-authority-track">
                        <i className="is-pending" style={{ width: `${(item.pending / 36) * 100}%` }} />
                        <i className="is-approved" style={{ width: `${(item.approved / 36) * 100}%` }} />
                        <i className="is-rejected" style={{ width: `${(item.rejected / 36) * 100}%` }} />
                        <i className="is-clarification" style={{ width: `${(item.clarification / 36) * 100}%` }} />
                      </div>
                      <div className="analytics-authority-statuses">
                        <span className="is-pending">{item.pending} Pending</span>
                        <span className="is-approved">{item.approved} Approved</span>
                        <span className="is-rejected">{item.rejected} Rejected</span>
                        <span className="is-clarification">{item.clarification} Clarification</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="analytics-approval-insight">
              <GroupsOutlined />
              <span>Assistant Manager has the highest active approval volume with <strong>36 items</strong>.</span>
            </div>
          </article>
          </SortableDashboardWidget>
          )}

          {canViewRecentActivity && (
          <SortableDashboardWidget
            {...getWidgetLayout("Recent_Activity")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--activity">
            <div className="analytics-panel-header analytics-panel-header--compact">
              <div>
                <span className="analytics-panel-kicker"><TrendingUpRounded /> Timeline</span>
                <h2>Recent Activity</h2>
                <p>Latest milestones across investment applications</p>
              </div>
              <Link className="analytics-text-action" to="/workflow">View all</Link>
            </div>
            <div className="analytics-activity-list">
              {filteredActivities.map((activity) => (
                <div className="analytics-activity-row" key={`${activity.application}-${activity.title}`}>
                  <span className="analytics-activity-marker" style={{ backgroundColor: activity.color }} />
                  <div className="analytics-activity-copy">
                    <strong>{activity.title}</strong>
                    <span>{activity.application} &middot; {activity.company}</span>
                  </div>
                  <time>{activity.time}</time>
                </div>
              ))}
              {filteredActivities.length === 0 && (
                <div className="analytics-activity-empty">No recent activity matches the selected stage.</div>
              )}
            </div>
          </article>
          </SortableDashboardWidget>
          )}

          {canViewExportTrends && (
          <SortableDashboardWidget
            {...getWidgetLayout("Export_Trends")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--markets">
            <div className="analytics-panel-header analytics-panel-header--compact">
              <div>
                <span className="analytics-panel-kicker"><PublicRounded /> Trade</span>
                <h2>Export Trends</h2>
                <p>Export value and year-on-year growth by sales channel</p>
              </div>
              <Link className="analytics-text-action" to="/dashboard/payments">View details</Link>
            </div>
            <div className="analytics-market-ratio" aria-label="82 percent exports and 18 percent local sales">
              {applicantMarkets.map((market) => (
                <i key={market.label} style={{ width: `${market.percentage}%`, backgroundColor: market.color }}>
                  {market.percentage}%
                </i>
              ))}
            </div>
            <div className="analytics-market-cards">
              {applicantMarkets.map((market) => (
                <div className="analytics-market-card" key={market.label}>
                  <span className="analytics-market-icon" style={{ color: market.color }}>
                    {market.label === "Exports" ? <PublicRounded /> : market.shortLabel}
                  </span>
                  <div>
                    <span>{market.label}</span>
                    <strong>{market.value} <small>({market.percentage}%)</small></strong>
                  </div>
                  <div className="analytics-market-payment">
                    <span><PaymentsOutlined /> {market.paymentLabel}</span>
                    <strong>{market.paymentAmount}</strong>
                  </div>
                </div>
              ))}
            </div>
            <div className="analytics-country-list">
              <h3>Top Export Destinations</h3>
              {internationalCountries.map(([country, amount]) => (
                <div key={country}><span>{country}</span><strong>{amount}</strong></div>
              ))}
            </div>
          </article>
          </SortableDashboardWidget>
          )}

          {canViewCorrespondence && (
          <SortableDashboardWidget
            {...getWidgetLayout("Needs_Attention_Notices_Correspondence")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
          <article className="analytics-panel analytics-panel--attention">
            <div className="analytics-panel-header analytics-panel-header--compact">
              <div>
                <span className="analytics-panel-kicker"><PendingActionsOutlined /> Follow-up</span>
                <h2>Needs Attention &mdash; Notices &amp; Correspondence</h2>
                <p>Requests awaiting an applicant response</p>
              </div>
              <Link className="analytics-text-action" to="/Investment-Promotion/Business/short_coming_correspondence">View all</Link>
            </div>
            <div className="analytics-attention-table-wrap">
              <table className="analytics-attention-table">
                <thead>
                  <tr>
                    <th>Notice Type</th>
                    <th>Requests Issued</th>
                    <th>Responses Received</th>
                    <th>Awaiting</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {correspondenceAttention.map((item) => (
                    <tr key={item.type}>
                      <td>{item.type}</td>
                      <td>{item.issued}</td>
                      <td>{item.received}</td>
                      <td>{item.awaiting}</td>
                      <td>
                        <div className="analytics-attention-progress">
                          <span><i className={`is-${item.tone}`} style={{ width: `${item.progress}%` }} /></span>
                          <strong>{item.progress}%</strong>
                        </div>
                      </td>
                    </tr>
                  ))}
                  <tr className="analytics-attention-total">
                    <td>Total</td>
                    <td>138</td>
                    <td>98</td>
                    <td>40</td>
                    <td>
                      <div className="analytics-attention-progress">
                        <span><i className="is-total" style={{ width: "71%" }} /></span>
                        <strong>71%</strong>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
          </SortableDashboardWidget>
          )}

          {canViewRevenueCollection && (
          <SortableDashboardWidget
            {...getWidgetLayout("Revenue_Collection")}
            isCustomizing={isCustomizing}
            onColumnSpanChange={updateDashboardWidgetColumnSpan}
          >
            <RevenueCollectionChart />
          </SortableDashboardWidget>
          )}
        </section>
        )}

        {hasExportWidgets && (
        <section className="export-analytics-section" aria-labelledby="export-analytics-title">
          <div className="export-section-heading">
            <div><span>Investment Promotion</span><h2 id="export-analytics-title">Export Performance Analytics</h2><p>Commitment delivery, market trends and exporter performance from the supplied reporting brief.</p></div>
            <span className="analytics-period-chip">Reporting year 2026</span>
          </div>
          <div className="export-analytics-grid">
            {exportWidgetPermissions.commitment && (
              <SortableDashboardWidget
                {...getWidgetLayout("Committed_vs_Actual_Exports")}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
              >
                <ExportCommitmentChart />
              </SortableDashboardWidget>
            )}
            {exportWidgetPermissions.trend && (
              <SortableDashboardWidget
                {...getWidgetLayout("Export_Trend_Country_Wise")}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
              >
                <ExportTrendChart />
              </SortableDashboardWidget>
            )}
            {exportWidgetPermissions.exporters && (
              <SortableDashboardWidget
                {...getWidgetLayout("Top_10_Exporters")}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
              >
                <ExporterPortfolioChart />
              </SortableDashboardWidget>
            )}
            {exportWidgetPermissions.zeroExports && (
              <SortableDashboardWidget
                {...getWidgetLayout("Active_Units_with_Zero_Exports")}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
              >
                <ZeroExportUnitsCard />
              </SortableDashboardWidget>
            )}
            {exportWidgetPermissions.zoneTrend && (
              <SortableDashboardWidget
                {...getWidgetLayout("Export_Trend_Zone_Wise")}
                isCustomizing={isCustomizing}
                onColumnSpanChange={updateDashboardWidgetColumnSpan}
              >
                <ZoneTrendMultiChartWidget />
              </SortableDashboardWidget>
            )}
          </div>
        </section>
        )}
        </SortableContext>
        </DndContext>

      </Box>
    </ThemeProvider>
  );
}

Dashboard.propTypes = {
  view: PropTypes.string,
  menuSubcategory: PropTypes.string,
  menuModuleId: PropTypes.number,
};
