import { useCallback, useEffect, useMemo, useState } from "react";
import { useFieldArray, useWatch } from "react-hook-form";
import { Col, Row } from "reactstrap";

import { Add } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { getLOVHsCode, getLOVUOM } from "../../../../api/lov/services";
import { useLovQuery } from "../../../../hooks/useLOVQuerry";
import InputSelectFieldLOV from "../../../elements/InputSelectField/StyledSelectFieldLOV";
import StyledTextField from "../../../elements/InputTextField/StyledTextField";
import "./index.css";
import InputSelectField from "../../../elements/InputSelectField";
import { useTheme } from '../../../../context/theme'


const NestedinputGoodsDetailBaseModel = ({
  control,
  index,
  errors,
  setValue,
  getValues,
  trigger,
}) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const isFormSubmitted = useSelector(
    (state) => state?.guestForm?.isFormSubmitted
  );
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [selectIndex, setSelectedIndex] = useState(0);
  const [editingIndex, setEditingIndex] = useState(null);

  const baseColumns = [
    {
      field: "s.n",
      headerName: "S.No",
      width: 90,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "Raw Material",
      headerName: "Zone",
      width: 200,
      sortable: true,
      disableColumnMenu: true,
    },

    {
      field: "uomId",
      headerName: "UOM",
      width: 200,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "hsCodeId",
      headerName: "Hs Code",
      width: 200,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "inputPerKgs",
      headerName: "Input Per Kgs",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "wastages5Per",
      headerName: "Wastages 5%",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "totalInput",
      headerName: "totalInput",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "totalConsumption",
      headerName: "Total Consumption",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "totalInputWithWastage",
      headerName: "Total Input With Wastage",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
    {
      field: "totalOutPut",
      headerName: "Total Output",
      width: 150,
      sortable: true,
      disableColumnMenu: true,
    },
  ];

  const actionColumn = {
    field: "actions",
    headerName: "Actions",
    width: 120,
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => (
      <>
        {params.row.id !== "total" && (
          <>
            {!isFormSubmitted && (
              <>
                <IconButton
                  size="small"
                  onClick={() => handleEdit(params.row.id)}
                >
                  <EditIcon color="primary" fontSize="small" />
                </IconButton>

                {fields.length > 1 && (
                  <IconButton
                    size="small"
                    onClick={() => handleDelete(params.row.id)}
                  >
                    <DeleteIcon color="error" fontSize="small" />
                  </IconButton>
                )}
              </>
            )}
          </>
        )}
      </>
    ),
  };

  // Final columns used in DataGrid
  const columns = isFormSubmitted
    ? baseColumns
    : [...baseColumns, actionColumn];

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

  const { fields, append, remove } = useFieldArray({
    control,
    name: `iorDetailViewModel[${index}].inputGoodsDetailBaseModel`,
  });

  // Watch only specific fields needed for calculations
  const [inputGoodsDetails, estimateQty] = useWatch({
    control,
    name: [
      `iorDetailViewModel[${index}].inputGoodsDetailBaseModel`,
      `iorDetailViewModel[${index}].estimateQty`,
    ],
  });

  // Calculate totals for summary row
  const totals = useMemo(() => {
    return inputGoodsDetails?.reduce(
      (acc, detail) => {
        return {
          totalConsumption:
            acc.totalConsumption + (parseFloat(detail.totalConsumption) || 0),
          totalInputWithWastage:
            acc.totalInputWithWastage +
            (parseFloat(detail.totalInputWithWastage) || 0),
          totalOutPut: acc.totalOutPut + (parseFloat(detail.totalOutPut) || 0),
        };
      },
      { totalConsumption: 0, totalInputWithWastage: 0, totalOutPut: 0 }
    );
  }, [inputGoodsDetails]);

  // Debounced calculations
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!inputGoodsDetails) return;

      inputGoodsDetails?.forEach((detail, detailIndex) => {
        const inputPerKgs = parseFloat(detail.inputPerKgs) || 0;
        const wastages5Per = parseFloat(detail.wastages5Per) || 0;
        const totalInput = inputPerKgs + wastages5Per;
        const totalConsumption = totalInput * (parseFloat(estimateQty) || 0);
        const totalOutPut =
          totalConsumption - (parseFloat(detail.totalInputWithWastage) || 0);

        // Only update if values changed
        const currentValues = getValues(
          `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${detailIndex}]`
        );

        if (
          parseFloat(currentValues?.totalInput || 0).toFixed(2) !==
          totalInput.toFixed(2)
        ) {
          setValue(
            `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${detailIndex}].totalInput`,
            totalInput.toFixed(2),
            { shouldValidate: true }
          );
        }

        if (
          parseFloat(currentValues?.totalConsumption || 0).toFixed(2) !==
          totalConsumption.toFixed(2)
        ) {
          setValue(
            `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${detailIndex}].totalConsumption`,
            totalConsumption.toFixed(2),
            { shouldValidate: true }
          );
        }

        if (
          parseFloat(currentValues?.totalOutPut || 0).toFixed(2) !==
          Math.max(0, totalOutPut).toFixed(2)
        ) {
          setValue(
            `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${detailIndex}].totalOutPut`,
            Math.max(0, totalOutPut).toFixed(2),
            { shouldValidate: true }
          );
        }
      });
    }, 150); // 150ms debounce

    return () => clearTimeout(timer);
  }, [inputGoodsDetails, estimateQty, index, setValue, getValues]);

  const handleFilterOption = (uomid, opts) => {
    const label = opts?.find((item) => item?.value == uomid);
    console.log(label, "hehehe");
    return label?.label

  }
  // Prepare data for DataGrid including totals row
  const dataGridRows = useMemo(() => {
    const rows =
      inputGoodsDetails?.map((row, idx) => ({
        id: idx,
        ...row,
        uomId: handleFilterOption(row?.uomId, uomOptions) || "",
        hsCodeId: handleFilterOption(row?.hsCodeId, hsOptions) || "",
        "s.n": idx + 1,
        "Raw Material": row.inputGoods,
      })) || [];

    // Add totals row
    if (rows.length > 0) {
      rows.push({
        id: "total",
        "s.n": "Total",
        "Raw Material": "",
        totalConsumption: totals?.totalConsumption.toFixed(2),
        totalInputWithWastage: totals?.totalInputWithWastage.toFixed(2),
        totalOutPut: totals?.totalOutPut.toFixed(2),
      });
    }

    return rows;
  }, [inputGoodsDetails, totals]);

  const validateCurrentRow = useCallback(async () => {
    if (selectIndex === null) return true;

    const fieldPrefix = `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}]`;
    return await trigger([
      `${fieldPrefix}.inputGoods`,
      `${fieldPrefix}.hsCodeId`,
      `${fieldPrefix}.uomId`,
      `${fieldPrefix}.inputPerKgs`,
      `${fieldPrefix}.wastages5Per`,
      `${fieldPrefix}.totalInputWithWastage`,
    ]);
  }, [selectIndex, index, trigger]);

  const handleAdd = useCallback(async () => {
    // Validate current row before adding a new one
    if (fields.length > 0) {
      const isValid = await validateCurrentRow();
      if (!isValid) return;
    }

    const newIndex = fields.length;
    append({
      inputGoods: "",
      inputPerKgs: "",
      hsCodeId: "",
      uomId: "",
      wastages5Per: "",
      totalInput: "",
      totalConsumption: "",
      totalInputWithWastage: "",
      totalOutPut: "",
    });

    // Set the new index as selected
    setSelectedIndex(newIndex);
    setEditingIndex(null);

    // Clear all fields for the new row
    const fieldPrefix = `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${newIndex}]`;

    setValue(`${fieldPrefix}.inputGoods`, "");
    setValue(`${fieldPrefix}.inputPerKgs`, "");
    setValue(`${fieldPrefix}.hsCodeId`, "");
    setValue(`${fieldPrefix}.uomId`, "");
    setValue(`${fieldPrefix}.wastages5Per`, "");
    setValue(`${fieldPrefix}.totalInput`, "");
    setValue(`${fieldPrefix}.totalConsumption`, "");
    setValue(`${fieldPrefix}.totalInputWithWastage`, "");
    setValue(`${fieldPrefix}.totalOutPut`, "");

    if (fields.length > 0) {
      const isValid = await validateCurrentRow();
      if (!isValid) return;
    }
  }, [append, fields.length, validateCurrentRow, setValue, index]);

  const handleEdit = (rowIndex) => {
    if (rowIndex === "total") return;

    // Get the current values for the row being edited
    const rowData = getValues(
      `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${rowIndex}]`
    );

    // Set the form fields with the row's data
    const fieldPrefix = `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${rowIndex}]`;

    setValue(`${fieldPrefix}.inputGoods`, rowData.inputGoods);
    setValue(`${fieldPrefix}.inputPerKgs`, rowData.inputPerKgs);
    setValue(`${fieldPrefix}.hsCodeId`, rowData.hsCodeId);
    setValue(`${fieldPrefix}.uomId`, rowData.uomId);
    setValue(`${fieldPrefix}.wastages5Per`, rowData.wastages5Per);
    setValue(`${fieldPrefix}.totalInput`, rowData.totalInput);
    setValue(`${fieldPrefix}.totalConsumption`, rowData.totalConsumption);
    setValue(
      `${fieldPrefix}.totalInputWithWastage`,
      rowData.totalInputWithWastage
    );
    setValue(`${fieldPrefix}.totalOutPut`, rowData.totalOutPut);

    // Set the selected and editing indices
    setSelectedIndex(rowIndex);
    setEditingIndex(rowIndex);
    console.log(rowIndex, "im here");
  };

  useEffect(() => {
    // Check if editingIndex is not null or undefined
    if (editingIndex !== null && editingIndex !== undefined) {
      if (editingIndex === "total") return;
      console.log(editingIndex, "im here as");

      // Get the current values for the row being edited
      const rowData = getValues(
        `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${editingIndex}]`
      );

      // Set the form fields with the row's data
      const fieldPrefix = `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${editingIndex}]`;

      setValue(`${fieldPrefix}.inputGoods`, rowData.inputGoods);
      setValue(`${fieldPrefix}.inputPerKgs`, rowData.inputPerKgs);
      setValue(`${fieldPrefix}.hsCodeId`, rowData.hsCodeId);
      setValue(`${fieldPrefix}.uomId`, rowData.uomId);
      setValue(`${fieldPrefix}.wastages5Per`, rowData.wastages5Per);
      setValue(`${fieldPrefix}.totalInput`, rowData.totalInput);
      setValue(`${fieldPrefix}.totalConsumption`, rowData.totalConsumption);
      setValue(
        `${fieldPrefix}.totalInputWithWastage`,
        rowData.totalInputWithWastage
      );
      setValue(`${fieldPrefix}.totalOutPut`, rowData.totalOutPut);
    }
  }, [editingIndex, getValues, index, setValue]);

  const handleDelete = useCallback(
    (rowIndex) => {
      if (rowIndex === "total" || fields.length <= 1) return;

      // Get the data from row-1 (if it exists) to prefill later
      const previousRowData =
        rowIndex > 0
          ? getValues(
            `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${rowIndex - 1}]`
          )
          : null;

      // Remove the current row
      remove(rowIndex);

      // Calculate the new selected index (select row-1 if available)
      const newSelectedIndex = rowIndex > 0 ? rowIndex - 1 : 0;
      setSelectedIndex(newSelectedIndex);
      setEditingIndex(null);

      // Prefill fields with data from row-1 if it exists
      if (previousRowData) {
        const fieldPrefix = `iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${newSelectedIndex}]`;

        setValue(`${fieldPrefix}.inputGoods`, previousRowData.inputGoods);
        setValue(`${fieldPrefix}.inputPerKgs`, previousRowData.inputPerKgs);
        setValue(`${fieldPrefix}.hsCodeId`, previousRowData.hsCodeId);
        setValue(`${fieldPrefix}.uomId`, previousRowData.uomId);
        setValue(`${fieldPrefix}.wastages5Per`, previousRowData.wastages5Per);
        setValue(`${fieldPrefix}.totalInput`, previousRowData.totalInput);
        setValue(
          `${fieldPrefix}.totalConsumption`,
          previousRowData.totalConsumption
        );
        setValue(
          `${fieldPrefix}.totalInputWithWastage`,
          previousRowData.totalInputWithWastage
        );
        setValue(`${fieldPrefix}.totalOutPut`, previousRowData.totalOutPut);
      }

      trigger();
    },
    [remove, fields.length, index, getValues, setValue, trigger]
  );

  return (
    <>
      <div
        className=""
        style={{
          marginLeft: "20px",
          borderLeft: "5px solid #23408e",
          marginBottom: "20px",
          backgroundColor: themeMode === "dark" ? "#404040" : "#E5F2FF4D",
          padding: "30px 10px 20px 30px",
        }}
      >
        {/* <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px 10px",
            backgroundColor: "#f5f5f5",
            cursor: "pointer",
          }}
        >
          <Typography variant="h6">items </Typography>

          <Col className="IORDetalsCol2 d-flex align-items-center justify-content-end">
            <IconButton
              aria-label="add"
              size="medium"
              onClick={() => handleAdd()}
            >
              <Add sx={{ color: "#23408e" }} />
            </IconButton>
            {/* {selectIndex > 0 && (
              <IconButton
                onClick={() => handleDelete(selectIndex)}
                aria-label="delete"
                size="medium"
              >
                <DeleteIcon color="error" fontSize="inherit" />
              </IconButton>
            )}
          </Col>
        </Box>
         */}

        <Box sx={{ padding: "20px" }}>
          <Row className="">
            <Col md={4} className="">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].inputGoods`}
                label="Raw Material"
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.inputGoods
                }
                control={control}
                type="text"
              />
            </Col>

            <Col md={4} className="">
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  marginBottom: "8px",
                }}
              >
                {"HSCode"} {<span style={{ color: "red" }}>*</span>}
              </span>
              <InputSelectField
                sx={{
                  backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "#ffffff",
                  mb: "23px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#000",
                    px: 2,
                    "& fieldset": {
                      borderColor: "#ccc",
                    },
                    "&:hover fieldset": {
                      borderColor: "#aaa",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#aaa",
                    },
                  },
                  "& .MuiSelect-select": {
                    padding: "0 !important",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                  },
                }}
                disabled={isFormSubmitted}
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].hsCodeId`}
                label={""}
                isLoading={hsLoading}
                control={control}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.hsCodeId
                }
                options={hsOptions}
                //options={dummyOptions}
                onInputChange={(event, value, reason) => {
                  if (reason === "input") setuomSearchTerm(value || "");
                }}
              />
              {/* <InputSelectFieldLOV
                sx={{
                  backgroundColor: "unset",
                }}
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].hsCodeId`}
                label={"HsCode"}
                isLoading={hsLoading}
                control={control}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.hsCodeId
                }
                options={hsOptions}
                onInputChange={(event, value, reason) => {
                  if (reason === "input") sethsSearchTerm(value || "");
                }}
              /> */}
            </Col>
            <Col md={4} className="">
              <span
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  marginBottom: "8px",
                }}
              >
                {"UOM"} {<span style={{ color: "red" }}>*</span>}
              </span>
              <InputSelectField
                sx={{
                  backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "#ffffff",
                  mb: "23px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#000",
                    px: 2,
                    "& fieldset": {
                      borderColor: "#ccc",
                    },
                    "&:hover fieldset": {
                      borderColor: "#aaa",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#aaa",
                    },
                  },
                  "& .MuiSelect-select": {
                    padding: "0 !important",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                  },
                }}
                disabled={isFormSubmitted}
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].uomId`}
                label=""
                isLoading={uomLoading}
                control={control}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.uomId
                }
                type="text"
                options={uomOptions}
                //options={dummyOptions}
                onInputChange={(event, value, reason) => {
                  if (reason === "input") setuomSearchTerm(value || "");
                }}
              />

              {/* <InputSelectFieldLOV
                sx={{
                  backgroundColor: "unset",
                }}
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].uomId`}
                label="UOM"
                isLoading={uomLoading}
                control={control}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.uomId
                }
                type="text"
                options={uomOptions}
                onInputChange={(event, value, reason) => {
                  if (reason === "input") setuomSearchTerm(value || "");
                }}
              /> */}
            </Col>
            <Col md={4} className="IORDetalsCol2">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].inputPerKgs`}
                label="Input Per Kgs"
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.inputPerKgs
                }
                control={control}
                type="number"
              />
            </Col>
            <Col md={5} className="IORDetalsCol2">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].wastages5Per`}
                label="Wastages @5%"
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.wastages5Per
                }
                control={control}
                type="number"
              />
            </Col>
            <Col md={5} className="IORDetalsCol2">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].totalInput`}
                label="Total Input"
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.totalInput
                }
                control={control}
                disabled={true}
                type="number"
              />
            </Col>

            <Col md={5} className="IORDetalsCol2">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].totalConsumption`}
                label="Total Consumption"
                disabled={true}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.totalConsumption
                }
                control={control}
                type="number"
              />
            </Col>
            <Col md={5} className="IORDetalsCol2">
              <StyledTextField
                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].totalInputWithWastage`}
                label="Total Wastage"
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]
                    ?.totalInputWithWastage
                }
                control={control}
                type="number"
              />
            </Col>

            <Col md={5} className="IORDetalsCol2">
              <StyledTextField

                name={`iorDetailViewModel[${index}].inputGoodsDetailBaseModel[${selectIndex}].totalOutPut`}
                label="Total Output"
                disabled={true}
                error={
                  errors?.iorDetailViewModel?.[index]
                    ?.inputGoodsDetailBaseModel?.[selectIndex]?.totalOutPut
                }
                control={control}
                type="number"
              />
            </Col>
          </Row>
          <Row>
            <Col md={12}>
              <div className="d-flex justify-content-end">
                {/*
                <Button
                  disabled={
                    errors?.iorDetailViewModel?.[index]
                      ?.inputGoodsDetailBaseModel || isFormSubmitted
                  }
                  className=" mb-0"
                  onClick={() => handleAdd()}
                >
                  <Add color="#ffffff" sx={{ marginRight: "5px" }} /> ADD ITEM
                </Button>
              */}
              </div>
            </Col>
          </Row>
        </Box>

        <DataGrid
          rows={dataGridRows}
          columns={columns}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          getRowClassName={(params) => {
            const classes = [];
            if (params.id === "total") {
              classes.push("total-row");
            }
            if (params.id === selectIndex) {
              classes.push("active-row");
            }
            return classes.join(" ");
          }}
          disableColumnSelector
          disableColumnMenu
          disableRowSelectionOnClick={true}
          //  onRowClick={(params) => handleEdit(params.row.id)}
          sx={{
            "& .total-row": {
              backgroundColor: themeMode === "dark" ? "#E5F2FF15" : "#f5f5f5",
              fontWeight: "bold",
            },
            "& .total-row:hover": {
              backgroundColor: themeMode === "dark" ? "rgba(35, 64, 142, 0.08)" : "",
    
            },
            "& .active-row": {
              backgroundColor: "#E5F2FF05", // Light blue background
              fontWeight: "bold",
            },
            "& .active-row:hover": {
              backgroundColor: "rgba(35, 64, 142, 0.08)", // Light blue background
           
            },
            "& .MuiDataGrid-row:hover": {
              cursor: "pointer",
            },
            // Header styles
            "& .MuiDataGrid-columnHeader": {
              backgroundColor: themeMode === "dark" ? "#2F2E2E" : "",
                  color: themeMode === "dark" ? "white": "",
              fontWeight: "bold",
            },

          }}
        />
      </div>
    </>
  );
};

NestedinputGoodsDetailBaseModel.propTypes = {
  control: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  errors: PropTypes.object,
  setValue: PropTypes.func.isRequired,
  getValues: PropTypes.func.isRequired,
  trigger: PropTypes.func.isRequired,
  update: PropTypes.func,
};
export default NestedinputGoodsDetailBaseModel;
