const normalize = (value = "") => String(value).trim().toLowerCase();

export const getDepartmentKey = (departmentName = "") => {
  const department = normalize(departmentName);
  if (!department) return "";
  if (department.includes("engineering")) return "engineering";
  if (department.includes("facilit")) return "facilities";
  if (department.includes("finance") || department.includes("revenue") || department.includes("rcs") || department.includes("payment")) return "finance";
  if (department.includes("investment") || department === "ip" || department.includes("promotion")) return "ip";
  if (department.includes("hrms") || department.includes("human resource")) return "hrms";
  return "";
};

export const departmentDashboardPaths = {
  ip: "/Investment-Promotion/Dashboard/investment_promotion_dashboard",
  finance: "/Investment-Promotion/Sidebar_Menus/finance_dashboard",
  engineering: "/Investment-Promotion/Sidebar_Menus/Engineering_dashboard",
  facilities: "/Facility/Dashboard/facility",
  hrms: "/HRMS/dashboard",
};

export const getDepartmentDashboardPath = (departmentName = "") =>
  departmentDashboardPaths[getDepartmentKey(departmentName)] || "/dashboard";
