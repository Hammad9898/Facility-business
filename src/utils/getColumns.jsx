import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Button from "@mui/material/Button";
import OpenDialogOnElementClick from "../components/elements/OpenDialogOnElementClick";
import { setFormId } from "../redux/formSlice";
import { getStatusStyles } from "../helper/getStatusStyle";

export const getColumns = (dialogComponent, dispatch, type, refetch, extraDialogProps = {}) => {

  return [
    {
      field: "applicationNumber",
      headerName: "Application No.",
      flex: 1,
      minWidth: 190,
      disableColumnMenu: true,
    },
    {
      field: "name",
      headerName: "Applicant Name",
      flex: 1,
      minWidth: 200,
      disableColumnMenu: true,
    },
    // {
    //   field: "companyName",
    //   headerName: "Company Name",
    //   flex: 1,
    //   minWidth: 200,
    //   disableColumnMenu: true,
    // },
    {
      field: "applicationType",
      headerName: "Application Type",
      flex: 1,
      minWidth: 200,
      disableColumnMenu: true,
    },
    ...(["review stage", "final approval letter", "license agreement"].includes(type)
      ? [
          {
            field: "stage",
            headerName: "Stage",
            flex: 1,
            minWidth: 190,
            disableColumnMenu: true,
          },
          {
            field: "assignedUserName",
            headerName: "Assigned Officer",
            flex: 1,
            minWidth: 190,
            disableColumnMenu: true,
            renderCell: ({ row }) => (
              <div>
                <div>{row.assignedUserName || "-"}</div>
                <small>
                  {row.assignedOn
                    ? new Date(row.assignedOn).toLocaleString()
                    : "Not assigned"}
                </small>
              </div>
            ),
          },
        ]
      : []),
    ...(type === "allotment"
      ? [
          {
            field: "companyName",
            headerName: "Company Name",
            flex: 1,
            minWidth: 180,
            disableColumnMenu: true,
          },
          {
            field: "chairmanApprovedOn",
            headerName: "Chairman Approved",
            flex: 1,
            minWidth: 160,
            disableColumnMenu: true,
            renderCell: ({ value }) =>
              value
                ? new Date(value).toLocaleDateString(undefined, {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "-",
          },
        ]
      : []),
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 150,
      disableColumnMenu: true,
      renderCell: (params) => {
        const styles = getStatusStyles(params.value);
        return (
          <span
            className="dashboard-status-pill"
            style={{
              ...styles,
            }}
          >
            {params.value}
          </span>
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      minWidth: 150,
      disableColumnMenu: true,
      sortable: false,
      renderCell: (params) => {
        const hasActionPermission =
          typeof params.row.canTakeAction === "boolean";
        const canTakeAction = hasActionPermission
          ? params.row.canTakeAction
          : type !== "application info";
        const actionLabel = hasActionPermission
          ? canTakeAction
            ? "Proceed"
            : "View"
          : type === "application info"
            ? "View"
            : type === "Call for Add Doc"
              ? "New"
              : "Proceed";
        const formId = params.row.applicationId ?? params.row.action_User;

        return <OpenDialogOnElementClick
          element={ Button }
          elementProps={{
            className: "dashboard-action-button",
            variant: "contained",
            children: actionLabel,
            endIcon: <ArrowForwardIosIcon />,
            sx: {
              "& .MuiButton-endIcon svg": { fontSize: 14 },
            },
            onClick: () => {
              dispatch(setFormId(formId));
            },
          }}
          dialog={ dialogComponent }
          refetch={refetch}
          dialogProps={{
            formId,
            workflowTaskId:
              params.row.workflowTaskId ??
              params.row.documentWorkflowDetailId,
            applicationNumber: params.row.applicationNumber,
            applicantName: params.row.applicantName ?? params.row.name,
            companyName: params.row.companyName,
            subtitle: params.row.applicationType,
            date: params.row.submissionDate,
            canTakeAction,
            ...extraDialogProps,
          }}
        />
      },
    },
  ];
};
