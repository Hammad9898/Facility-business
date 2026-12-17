import "./index.css";
import BusinessLogicComponet from "../../../../../elements/businessLogicComponet/index";
import PhysicalInspectionDialog from "../SiteConstructionPlanDialog";
import { getColumnsEngineering } from "../../../../../../utils/getColumnsEngineering";
import { useMemo } from "react";
import { useDispatch } from "react-redux";

function Home() {
  const dispatch = useDispatch();
  const columns = useMemo(
    () =>
      getColumnsEngineering(
        PhysicalInspectionDialog,
        dispatch,
        "Site & Construction Plan"
      ),
    [dispatch]
  );

  const rows = [
    {
      id: 1,
      referenceId: "1001",
      submissionDate: "2024-03-01",
      companyName: "Tech Corp",
      applicationType: "New Registration",
      productLine: "Software",
      status: "Pending",
      actions: "View",
    },
    {
      id: 2,
      referenceId: "1002",
      submissionDate: "2024-03-05",
      companyName: "Innovate Ltd",
      applicationType: "Renewal",
      productLine: "Hardware",
      status: "Pending",
      actions: "View",
    },
  ];

  return (
    <BusinessLogicComponet
      row={rows}
      columns={columns}
      title={"Site & Construction Plan"}
    />
  );
}

export default Home;
