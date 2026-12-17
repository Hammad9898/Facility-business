import { Col, Row } from "reactstrap";

import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useFieldArray, useWatch } from "react-hook-form";
import { getLOVHsCode, getLOVUOM } from "../../../../api/lov/services.js";
import { useLovQuery } from "../../../../hooks/useLOVQuerry.js";
import { useTheme } from "../../../../context/theme";

const TypeIORDetails = ({ control, setValue, getValues, trigger }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode
  const [expanded, setExpanded] = useState(true);
  const [editingIndex, setEditingIndex] = useState(null);
  const [selectIndex, setSelectedIndex] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: `activity.iorDetailViewModel`,
  });

  const [iorDetailViewModel] = useWatch({
    control,
    name: [`activity.iorDetailViewModel`],
  });

  const {
    options: hsOptions,
    loading: hsLoading,
    setSearchTerm: sethsSearchTerm,
  } = useLovQuery("get_hs_lov", getLOVHsCode);

  const {
    options: uomOptions,
    loading: uomLoading,
    setSearchTerm: setuomSearchTerm,
  } = useLovQuery("get_nationality_lov", getLOVUOM);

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
  const handleFilterOption = (uomid, opts) => {
    const label = opts?.find((item) => item?.value == uomid);
    console.log(label, "hehehe");
    return label?.label;
  };

  const dataGridRows = useMemo(() => {
    return (iorDetailViewModel || [])
      .map((row, idx) => ({
        originalIndex: idx, // keep original position
        ...row,
      }))
      .reverse()
      .map((row, idx) => ({
        ...row,
        id: row.originalIndex,
        uomId: handleFilterOption(row?.uomId, uomOptions) || "",

        "s.n": idx + 1,
      }));
  }, [iorDetailViewModel]);


  useEffect(() => {
    if (editingIndex !== null && editingIndex !== undefined) {
      const rowData = getValues(`activity.iorDetailViewModel[${editingIndex}]`);

      const fieldPrefix = `activity.iorDetailViewModel[${editingIndex}]`;

      setValue(`${fieldPrefix}.finishGoods`, rowData.finishGoods);
      setValue(
        `${fieldPrefix}.iorDetailHsCodeBaseModel`,
        rowData.iorDetailHsCodeBaseModel
      );
      setValue(`${fieldPrefix}.uomId`, rowData.uomId);
      setValue(`${fieldPrefix}.estimateQty`, rowData.estimateQty);
    }
  }, [editingIndex, getValues, setValue]);

  const handleDelete = useCallback(
    (rowIndex) => {
      if (fields.length <= 1) return;

      const previousRowData =
        rowIndex > 0
          ? getValues(`activity.iorDetailViewModel[${rowIndex - 1}]`)
          : null;

      // Remove the current row
      remove(rowIndex);
      const newSelectedIndex = rowIndex > 0 ? rowIndex - 1 : 0;
      setSelectedIndex(newSelectedIndex);
      setEditingIndex(null);
      if (previousRowData) {
        const fieldPrefix = `activity.iorDetailViewModel[${newSelectedIndex}]`;

        setValue(`${fieldPrefix}.finishGoods`, previousRowData.finishGoods);
        setValue(
          `${fieldPrefix}.iorDetailHsCodeBaseModel`,
          previousRowData.iorDetailHsCodeBaseModel
        );
        setValue(`${fieldPrefix}.uomId`, previousRowData.uomId);
        setValue(`${fieldPrefix}.estimateQty`, previousRowData.estimateQty);
      }

      trigger();
    },
    [remove, fields.length, editingIndex, getValues, setValue, trigger]

  );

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
