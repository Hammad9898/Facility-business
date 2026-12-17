import { forwardRef, useEffect, useImperativeHandle, useMemo, useState } from "react";
import {
  Autocomplete,
  Checkbox as MuiCheckbox,
  Chip,
  CircularProgress,
  CssBaseline,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { CalendarMonthOutlined } from "@mui/icons-material";
import PropTypes from "prop-types";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { Col, Row } from "reactstrap";
import { useTheme } from "../../../../context/theme";
import InputSelectField from "../../../elements/InputSelectField";
import InputTextField from "../../../elements/InputTextField";
import { useLovQuery } from "../../../../hooks/useLOVQuerry";
import {
  getAllotmentPhaseLOV,
  getAllotmentSectorLOV,
  getPlotLOV,
  saveAllotment,
} from "../../../../api/dashboard/allotment";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { useNotifications } from "@toolpad/core";
import dayjs from "dayjs";

const fieldSx = {
  mb: 0,
  "& .MuiOutlinedInput-root": {
    height: 56,
    borderRadius: "8px",
  },
};

const sectionTitleSx = {
  fontSize: "1.15rem",
  fontWeight: 700,
  mb: 0.5,
};

const Allotment = forwardRef(function Allotment(
  { menuId, applicationId, readOnly = false },
  ref,
) {
  const { themeMode } = useTheme();
  const queryClient = useQueryClient();
  const notifications = useNotifications();

  const darkTheme = createTheme({ palette: { mode: "dark" } });
  const lightTheme = createTheme({ palette: { mode: "light" } });

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      phaseId: "",
      sectorId: "",
      plotIds: [],
      area: "",
      purpose: "",
      isConstructed: false,
      leaseFrom: null,
      leaseTo: null,
    },
  });

  const selectedPhaseId = useWatch({ control, name: "phaseId" });
  const selectedSectorId = useWatch({ control, name: "sectorId" });
  const selectedPlotIds = watch("plotIds") || [];
  const isConstructed = watch("isConstructed");
  const leaseFrom = watch("leaseFrom");
  const leaseTo = watch("leaseTo");

  useEffect(() => {
    register("plotIds", {
      validate: (value) =>
        value?.length > 0 || "At least one plot is required",
    });
    register("leaseFrom", { required: "Lease start date is required" });
    register("leaseTo", {
      required: "Lease end date is required",
      validate: (value) =>
        !leaseFrom ||
        !value ||
        !dayjs(value).isBefore(dayjs(leaseFrom), "day") ||
        "Lease end date cannot be before the start date",
    });
  }, [leaseFrom, register]);

  // --- Phase LOV ---
  const {
    options: phaseOptions,
    isFetching: isPhaseFetching,
    setSearchTerm: setPhaseSearchTerm,
  } = useLovQuery("allotment-phase-lov", getAllotmentPhaseLOV);

  // --- Sector LOV ---
  const {
    options: sectorOptions,
    isFetching: isSectorFetching,
    setSearchTerm: setSectorSearchTerm,
  } = useLovQuery(
    "allotment-sector-lov",
    getAllotmentSectorLOV,
    { phaseId: selectedPhaseId },
    Boolean(selectedPhaseId),
  );

  // Reset sector & plots when phase changes
  useEffect(() => {
    setValue("sectorId", "");
    setValue("plotIds", []);
  }, [selectedPhaseId, setValue]);

  // Reset plots when sector changes
  useEffect(() => {
    setValue("plotIds", []);
  }, [selectedSectorId, setValue]);

  // --- Plot LOV ---
  const [plotSearchTerm, setPlotSearchTerm] = useState("");
  const [debouncedPlotSearch, setDebouncedPlotSearch] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedPlotSearch(plotSearchTerm), 500);
    return () => clearTimeout(t);
  }, [plotSearchTerm]);

  const { data: plotData, isFetching: isPlotFetching } = useQuery({
    queryKey: [
      "get_plot_lov",
      {
        phaseId: selectedPhaseId,
        sectorId: selectedSectorId,
        search: debouncedPlotSearch,
      },
    ],
    queryFn: getPlotLOV,
    enabled: Boolean(selectedPhaseId && selectedSectorId),
    keepPreviousData: true,
    refetchOnWindowFocus: false,
  });

  const plotOptions = useMemo(() => {
    const payload = plotData?.data?.data;
    const records = Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload)
        ? payload
        : [];
    return records.map((p) => ({
      label: `Plot ${p.plotNo} (${p.plotSize || ""} m²)`,
      value: p.id,
      plotNo: p.plotNo,
      plotSize: p.plotSize,
    }));
  }, [plotData]);

  // --- Save mutation ---
  const { mutateAsync: doSave } = useMutation({
    mutationFn: saveAllotment,
    onSuccess: (response) => {
      notifications.show(
        response?.data?.message || "Allotment saved successfully.",
        { severity: "success" },
      );
      queryClient.invalidateQueries({
        queryKey: ["dashboard-menu-applications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["investment-proposal-history"],
      });
      queryClient.invalidateQueries({
        queryKey: ["investment-proposal-note-sheet"],
      });
      reset();
    },
    onError: (err) => {
      const msg = err?.response?.data?.message || "Unable to save allotment.";
      notifications.show(msg, { severity: "error" });
    },
  });

  useImperativeHandle(ref, () => ({
    submit: async ({ status, remarks, targetWorkflowDetailId } = {}) => {
      let success = false;
      await handleSubmit(async (formData) => {
        await doSave({
          menuId,
          applicationId,
          remarks: remarks?.trim(),
          status,
          phaseId: formData.phaseId,
          sectorId: formData.sectorId,
          plotIds: formData.plotIds,
          area: Number(formData.area) || 0,
          purpose: formData.purpose,
          isConstructed: formData.isConstructed,
          leaseFrom: formData.leaseFrom
            ? dayjs(formData.leaseFrom).format("YYYY-MM-DD")
            : null,
          leaseTo: formData.leaseTo
            ? dayjs(formData.leaseTo).format("YYYY-MM-DD")
            : null,
          ...(targetWorkflowDetailId != null
            ? { targetWorkflowDetailId }
            : {}),
        });
        success = true;
      })();
      return success;
    },
  }));

  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <CssBaseline />
      <Row className="g-4" style={{ padding: "24px" }}>
        {/* Location */}
        <Col xs={12}>
          <Typography sx={sectionTitleSx}>Location</Typography>
          <Typography variant="body2" color="text.secondary">
            Select the available phase, sector and plot(s) for this allotment.
          </Typography>
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <InputSelectField
            sx={fieldSx}
            name="phaseId"
            control={control}
            label="Phase"
            required
            disabled={readOnly}
            options={phaseOptions}
            loading={isPhaseFetching}
            error={errors.phaseId}
            rules={{ required: "Phase is required" }}
            placeholder="Select phase..."
            onInputChange={(event, value, reason) => {
              if (reason === "input") setPhaseSearchTerm(value || "");
            }}
          />
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <InputSelectField
            sx={fieldSx}
            name="sectorId"
            control={control}
            label="Sector"
            required
            disabled={readOnly || !selectedPhaseId}
            options={sectorOptions}
            loading={isSectorFetching}
            error={errors.sectorId}
            rules={{ required: "Sector is required" }}
            placeholder={selectedPhaseId ? "Select sector..." : "Select phase first"}
            onInputChange={(event, value, reason) => {
              if (reason === "input") setSectorSearchTerm(value || "");
            }}
          />
        </Col>

        {/* Plot Multi-Select */}
        <Col lg={4} md={6} sm={12} xs={12}>
          <Autocomplete
            multiple
            disableCloseOnSelect
            disabled={readOnly || !selectedSectorId}
            loading={isPlotFetching}
            options={plotOptions}
            getOptionLabel={(option) => option.label || ""}
            isOptionEqualToValue={(option, val) => option.value === val.value}
            value={plotOptions.filter((p) => selectedPlotIds.includes(p.value))}
            onChange={(_, data) => {
              setValue(
                "plotIds",
                data.map((d) => d.value),
                { shouldValidate: true },
              );
            }}
            onInputChange={(_, value, reason) => {
              if (reason === "input") setPlotSearchTerm(value || "");
            }}
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <MuiCheckbox
                  icon={<CheckBoxOutlineBlankIcon fontSize="small" />}
                  checkedIcon={<CheckBoxIcon fontSize="small" />}
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                {option.label}
              </li>
            )}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  variant="outlined"
                  label={option.plotNo || option.label}
                  size="small"
                  {...getTagProps({ index })}
                  key={option.value}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label={
                  <span>
                    Plot(s) <span style={{ color: "red" }}>*</span>
                  </span>
                }
                size="small"
                error={!!errors.plotIds}
                helperText={errors.plotIds?.message}
                placeholder={selectedPlotIds.length ? "" : "Select plots..."}
                slotProps={{ inputLabel: { shrink: true } }}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {isPlotFetching ? <CircularProgress size={18} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "auto",
                minHeight: 56,
                borderRadius: "8px",
              },
            }}
          />
        </Col>

        {/* Allotment Details */}
        <Col xs={12} style={{ marginTop: "32px" }}>
          <Typography sx={sectionTitleSx}>Allotment Details</Typography>
          <Typography variant="body2" color="text.secondary">
            Enter the allotted area, intended purpose and lease period.
          </Typography>
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <InputTextField
            name="area"
            control={control}
            label="Area (m²)"
            required
            type="number"
            disable={readOnly}
            sx={fieldSx}
            error={errors.area}
            rules={{
              required: "Area is required",
              min: { value: 0.01, message: "Area must be greater than zero" },
            }}
            placeholder="Enter allotted area"
          />
        </Col>

        <Col lg={8} md={6} sm={12} xs={12}>
          <Controller
            name="purpose"
            control={control}
            rules={{
              required: "Purpose is required",
              maxLength: {
                value: 500,
                message: "Purpose cannot exceed 500 characters",
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                multiline
                minRows={3}
                label={
                  <span>
                    Purpose <span style={{ color: "red" }}>*</span>
                  </span>
                }
                placeholder="Describe the intended use of the allotted plot(s)..."
                disabled={readOnly}
                error={!!errors.purpose}
                helperText={
                  errors.purpose?.message || `${field.value?.length || 0}/500`
                }
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: "8px" },
                  "& .MuiFormHelperText-root": { textAlign: "right" },
                }}
              />
            )}
          />
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <div
            style={{
              minHeight: 56,
              border: "1px solid rgba(128, 128, 128, 0.35)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
            }}
          >
            <FormControlLabel
              control={
                <MuiCheckbox
                  checked={isConstructed}
                  onChange={(e) => setValue("isConstructed", e.target.checked)}
                  disabled={readOnly}
                />
              }
              label="Plot is already constructed"
            />
          </div>
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={leaseFrom ? dayjs(leaseFrom) : null}
              onChange={(newValue) =>
                setValue("leaseFrom", newValue, { shouldValidate: true })
              }
              disabled={readOnly}
              slots={{ openPickerIcon: CalendarMonthOutlined }}
              label="Lease From"
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  variant: "outlined",
                  error: !!errors.leaseFrom,
                  helperText: errors.leaseFrom?.message,
                  sx: {
                    mb: "30px",
                    "& .MuiOutlinedInput-root": {
                      height: 56,
                      borderRadius: "8px",
                      backgroundColor: themeMode === "light" ? "#F6F6F6" : "inherit",
                    },
                  },
                },
              }}
            />
          </LocalizationProvider>
        </Col>

        <Col lg={4} md={6} sm={12} xs={12}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={leaseTo ? dayjs(leaseTo) : null}
              onChange={(newValue) =>
                setValue("leaseTo", newValue, { shouldValidate: true })
              }
              disabled={readOnly}
              minDate={leaseFrom ? dayjs(leaseFrom) : undefined}
              slots={{ openPickerIcon: CalendarMonthOutlined }}
              label="Lease To"
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  variant: "outlined",
                  error: !!errors.leaseTo,
                  helperText: errors.leaseTo?.message,
                  sx: {
                    mb: "30px",
                    "& .MuiOutlinedInput-root": {
                      height: 56,
                      borderRadius: "8px",
                      backgroundColor: themeMode === "light" ? "#F6F6F6" : "inherit",
                    },
                  },
                },
              }}
            />
          </LocalizationProvider>
        </Col>
      </Row>
    </ThemeProvider>
  );
});

Allotment.propTypes = {
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  readOnly: PropTypes.bool,
};

export default Allotment;
