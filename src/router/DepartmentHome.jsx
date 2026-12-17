import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getDepartmentDashboardPath } from "../utils/departmentAccess";

export default function DepartmentHome() {
  const departmentName = useSelector((state) => state?.auth?.user?.departmentName);
  return <Navigate to={getDepartmentDashboardPath(departmentName)} replace />;
}
