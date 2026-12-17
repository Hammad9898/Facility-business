import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Button from "@mui/material/Button";
import OpenDialogOnElementClick from "../components/elements/OpenDialogOnElementClick";
import { setFormId } from "../redux/formSlice";
import { getStatusStyles } from "../helper/getStatusStyle";

export const getColumnsEngineering = (dialogComponent, dispatch, type) => {

  return [
    {
      field: "referenceId",
      headerName: "ID",
      width: 120,
      disableColumnMenu: true,
    },
    {
      field: "submissionDate",
      headerName: "Submission Date",
      flex: 1,
      minWidth: 90,
      disableColumnMenu: true,
    },
    {
      field: "companyName",
      headerName: "Company Name",
      flex: 1,
      minWidth: 200,
      disableColumnMenu: true,
    },
    {
      field: "applicationType",
      headerName: "Application Type",
      flex: 1,
      minWidth: 200,
      disableColumnMenu: true,
    },
    {
      field: "productLine",
      headerName: "Product Line",
      flex: 1,
      minWidth: 200,
      disableColumnMenu: true,
    },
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
            style={{
              padding: "5px 14px",
              borderRadius: "5px",
              fontWeight: "bold",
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
      renderCell: (params) => (
        <OpenDialogOnElementClick
          element={Button}
          elementProps={{
            className: "dashboard-action-button",
            variant: "contained",
            children: type === "application info" ? "View" : "Proceed",
            endIcon: <ArrowForwardIosIcon />,
            sx: {
              backgroundColor: "#1976D2",
              "&:hover": { backgroundColor: "#1976D2" },
              onClick: () => {
                dispatch(setFormId(params.row.referenceId));
              },
            },
          }}
          dialog={dialogComponent}
          dialogProps={{
            formId: params.row.referenceId,
            subtitle: params.row.applicationType,
            date: params.row.submissionDate,
          }}
        />
      ),
    },
  ];
};
