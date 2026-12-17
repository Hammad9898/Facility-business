import { Col, Row } from "reactstrap";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";
import { useTheme } from "../../../../../../context/theme";

const TypeIORDetails = ({ control, setValue, getValues, trigger }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode
  const [editingIndex, setEditingIndex] = useState(null);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  
  const columns = [
    {
      field: "s.n",
      headerName: "S.No",
      width: 90,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "finishGoods",
      headerName: "Finished Goods",
      width: 500,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "uomId",
      headerName: "UOMID",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
      renderCell: (params) => {
        const hsCodes = params?.row?.uomId;
        return <span>{hsCodes}</span>;
      },
    },
    {
      field: "iorDetailHsCodeBaseModel",
      headerName: "Hs Code",
      width: 350,
      sortable: true,
      disableColumnMenu: true,
      renderCell: (params) => {
        const hsCodes = params?.row?.iorDetailHsCodeBaseModel || [];
        const labelList = hsCodes.map((item) => item.label).join(", ");
        return <span>{labelList}</span>;
      },
    },
    {
      field: "estimateQty",
      headerName: "EstimateQty",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
  ];
  
  const dataGridRows = [
    { id: 1, "s.n": 1, finishGoods: "Product A", uomId: "KG", iorDetailHsCodeBaseModel: [{ label: "HS1234" }], estimateQty: 100 },
    { id: 2, "s.n": 2, finishGoods: "Product B", uomId: "L", iorDetailHsCodeBaseModel: [{ label: "HS5678" }], estimateQty: 200 },

  ]
  return (
    <Row className="mb-4">
      <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Input/Output Ratio (IOR) Details</h4>
      <span className={`${themeMode === "dark" ? "upload-title-dark" : "upload-title"} mb-2 `}>
        Performa for details of input/output ratio of raw material and finished
        goods
      </span>
      <div className="mt-0">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            cursor: "pointer",
          }}
          className={"px-2"}
        >
          <Col className="IORDetalsCol2 d-flex align-items-center justify-content-end">
          </Col>
        </Box>
      </div>
      <Row>
      </Row>
      <DataGrid
        rows={dataGridRows}
        columns={columns}
        pageSize={5}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        rowsPerPageOptions={[5]}
        disableColumnSelector
        disableColumnMenu
        disableRowSelectionOnClick={true}
        sx={{
          "& .active-row": {
            backgroundColor: "rgba(35, 64, 142, 0.08)",
            fontWeight: "bold",
          },
          "& .MuiDataGrid-row:hover": {
            cursor: "pointer",
             backgroundColor: themeMode === "dark" ? "rgba(35, 64, 142, 0.08)" : "",
          },
          "& .MuiDataGrid-row": {
             backgroundColor: "#E5F2FF05",
          },
          "& .error-cell": {
            backgroundColor: "rgba(255, 0, 0, 0.10)",
          },
          // **Header styles**
          "& .MuiDataGrid-columnHeader": {
            backgroundColor: themeMode === "dark" ? "#2F2E2E" : "", 
            color: themeMode === "dark" ? "white": "",
            fontWeight: "bold",
          },
        }}
        getRowClassName={(params) => {
          return params.id === editingIndex ? "active-row" : "";
        }}
      />
    </Row>
  );
};

export default TypeIORDetails;
