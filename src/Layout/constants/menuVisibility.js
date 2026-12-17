export const EXCLUDED_SIDEBAR_SUBCATEGORIES = [
  "Business",
  "charts",
  "Gate-pass-for-Export-Abroad",
  "Gate-Pass-For-Export-to-Tariff-Area",
  "Export-Noc",
  "Gate-Pass-for-Sub-Contracting-Incoming",
  "weboc-Id",
  "Gate-Pass-for-Sub-Contracting-Outgoing",
  "Import-Noc",
];

export const SIDEBAR_BUSINESS_PAGE_MENU_ALIASES = ["Invoice"];

export const EXCLUDED_DASHBOARD_ACCORDION_MENU_ALIASES = [
  "Call for Additional Document",
  "Short Coming Correspondence",
  "General Correspondence",
  "Invoice",
  "Scrutiny History",
  "Total Applications",
  "New Applications",
  "Under_Processing",
  "Pending My Action",
  "Approved Applications",
  "Active Investors",
  "Application Trend",
  "Applications by Stage",
  "Approval Queue by Authority",
  "Recent Activity",
  "Committed vs Actual Exports",
  "Active Units with Zero Exports",
  "Export Trend — Country Wise",
  "Top 10 Exporters",
  "Export Trend — Zone Wise",
  "Revenue Collection",
];

// Add Facility API menuName values here to hide their workflow accordions.
// Example: "gate-pass-export-abroad-payment"
export const EXCLUDED_FACILITY_WORKFLOW_MENU_NAMES = [];

// Facility subcategories listed here will not appear as cards on /workflow.
export const EXCLUDED_FACILITY_WORKFLOW_SUBCATEGORIES = ["Dashboard"];

const normalize = (value = "") => String(value).trim().toLowerCase();

export const isSidebarExcludedSubCategory = (subCategoryName = "") =>
  EXCLUDED_SIDEBAR_SUBCATEGORIES.some(
    (excludedSubCategory) =>
      normalize(excludedSubCategory) === normalize(subCategoryName)
  );

export const isSidebarBusinessPageMenu = (menuAlias = "") =>
  SIDEBAR_BUSINESS_PAGE_MENU_ALIASES.some(
    (sidebarMenuAlias) => normalize(sidebarMenuAlias) === normalize(menuAlias)
  );

export const isDashboardAccordionMenuExcluded = (menuAlias = "") =>
  EXCLUDED_DASHBOARD_ACCORDION_MENU_ALIASES.some(
    (excludedMenuAlias) =>
      normalize(excludedMenuAlias) === normalize(menuAlias)
  );

export const isFacilityWorkflowMenuExcluded = (menuName = "") =>
  EXCLUDED_FACILITY_WORKFLOW_MENU_NAMES.some(
    (excludedMenuName) => normalize(excludedMenuName) === normalize(menuName)
  );

export const isFacilityWorkflowSubcategoryExcluded = (subCategoryName = "") =>
  EXCLUDED_FACILITY_WORKFLOW_SUBCATEGORIES.some(
    (excludedSubCategory) =>
      normalize(excludedSubCategory) === normalize(subCategoryName)
  );
