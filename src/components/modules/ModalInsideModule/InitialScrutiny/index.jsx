import { CalendarMonthOutlined } from "@mui/icons-material";
import {
  Alert,
  Box,
  Checkbox,
  Chip,
  CircularProgress,
  CssBaseline,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { DataGrid } from "@mui/x-data-grid";
import { useQuery } from "@tanstack/react-query";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import PropTypes from "prop-types";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { useTheme } from "../../../../context/theme";
import { getInitialScrutinyChecklist } from "../../../../api/dashboard/investmentPromotion";
import ShortcomingLetterSection from "../../../elements/ShortcomingLetterSection";
import ShortcomingHistory from "../../../elements/ShortcomingHistory";
import "./index.css";

const noop = () => {};

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const normalizeBoolean = (value) => {
  if (typeof value === "boolean") return value;
  return ["true", "1", "yes", "y", "mandatory"].includes(
    String(value ?? "").trim().toLowerCase(),
  );
};

const getChecklistItems = (response) => {
  const payload = response?.data?.data ?? response?.data;
  if (Array.isArray(payload)) return payload;

  const records =
    payload?.checklistItems ??
    payload?.checklist ??
    payload?.items ??
    payload?.records ??
    payload?.data;

  return Array.isArray(records) ? records : null;
};

const getChecklistDetails = (response) =>
  response?.data?.data ?? response?.data ?? null;

const normalizeChecklist = (response, { includeSavedFindings = false } = {}) => {
  const items = getChecklistItems(response);
  if (!items) return null;

  return items.map((item, index) => ({
    id:
      item.applicationChecklistDetailId ??
      item.initialScrutinyChecklistId ??
      item.checkListDetailId ??
      item.checklistDetailId ??
      item.checklistId ??
      item.id ??
      index + 1,
    checklist:
      item.checklist ??
      item.checklistName ??
      item.name ??
      item.title ??
      item.description ??
      `Checklist item ${index + 1}`,
    mandatory: normalizeBoolean(
      item.mandatory ?? item.isMandatory ?? item.checkListType,
    ),
    checked: normalizeBoolean(
      item.checked ?? item.isChecked ?? item.isCompliant ?? item.yesNo,
    ),
    finding: includeSavedFindings
      ? item.finding ?? item.findings ?? item.remarks ?? item.comments ?? ""
      : "",
  }));
};

const InitialScrutiny = forwardRef(function InitialScrutiny(
  { readOnly = false, onStateChange = noop, applicationId },
  ref,
) {
  const { themeMode } = useTheme();
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });
  const [scrutinyDate, setScrutinyDate] = useState(null);
  const [scrutinyRemarks, setScrutinyRemarks] = useState("");
  const [letterBody, setLetterBody] = useState("");
  const [rows, setRows] = useState([]);
  const [validationAttempted, setValidationAttempted] = useState(false);

  const {
    data: checklistResponse,
    isFetching: isChecklistFetching,
    error: checklistError,
  } = useQuery({
    queryKey: ["investment-proposal-initial-scrutiny-checklist", { applicationId }],
    queryFn: getInitialScrutinyChecklist,
    enabled: Boolean(applicationId),
    retry: false,
    refetchOnWindowFocus: false,
  });

  const apiRows = useMemo(
    () =>
      normalizeChecklist(checklistResponse, {
        includeSavedFindings: readOnly,
      }),
    [checklistResponse, readOnly],
  );

  const checklistDetails = useMemo(
    () => getChecklistDetails(checklistResponse),
    [checklistResponse],
  );

  useEffect(() => {
    if (apiRows) setRows(apiRows);
  }, [apiRows]);

  useEffect(() => {
    if (!readOnly || !checklistDetails) return;

    const savedDate = checklistDetails.initialScrutinyDate;
    const parsedDate = savedDate ? dayjs(savedDate) : null;

    setScrutinyDate(parsedDate?.isValid() ? parsedDate : null);
    setScrutinyRemarks(checklistDetails.initialScrutinyRemarks ?? "");
  }, [checklistDetails, readOnly]);

  const allMandatoryPassed = useMemo(
    () =>
      rows.length > 0 &&
      rows.filter((item) => item.mandatory).every((item) => item.checked),
    [rows],
  );

  const missingMandatoryFindings = useMemo(
    () =>
      rows.filter(
        (item) => item.mandatory && !item.checked && !item.finding.trim(),
      ),
    [rows],
  );

  const missingDocumentsHtml = useMemo(() => {
    const items = rows
      .filter((item) => !item.checked)
      .map((item) => {
        const finding = item.finding.trim();
        return `<li><strong>${escapeHtml(item.checklist)}</strong>${
          finding ? `: ${escapeHtml(finding)}` : ""
        }</li>`;
      });

    return items.length ? `<ul>${items.join("")}</ul>` : "";
  }, [rows]);

  const letterChecklistItems = useMemo(
    () =>
      rows.map((item) => ({
        checkListDetailId: item.id,
        isCompliant: Boolean(item.checked),
        finding: item.finding.trim() || null,
      })),
    [rows],
  );

  const hasLetterBody = Boolean(
    letterBody.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim(),
  );

  const canSubmitShortcoming = Boolean(
    scrutinyDate &&
      scrutinyRemarks.trim() &&
      rows.length &&
      missingMandatoryFindings.length === 0 &&
      hasLetterBody,
  );

  const canSubmit = Boolean(
    scrutinyDate &&
      scrutinyRemarks.trim() &&
      rows.length &&
      (allMandatoryPassed || canSubmitShortcoming),
  );

  const payload = useMemo(
    () => ({
      applicationId,
      scrutinyDate: scrutinyDate?.format?.("YYYY-MM-DD") ?? null,
      scrutinyRemarks: scrutinyRemarks.trim(),
      letterBody,
      checklistItems: rows.map((item) => ({
        checkListDetailId: item.id,
        isCompliant: Boolean(item.checked),
        finding: item.finding.trim() || null,
      })),
    }),
    [applicationId, letterBody, rows, scrutinyDate, scrutinyRemarks],
  );

  useImperativeHandle(
    ref,
    () => ({
      getPayload: () => payload,
      validate: () => {
        setValidationAttempted(true);
        return canSubmit;
      },
    }),
    [canSubmit, payload],
  );

  useEffect(() => {
    onStateChange({
      allMandatoryPassed,
      canSubmitShortcoming,
      canSubmit,
      payload,
    });
  }, [allMandatoryPassed, canSubmit, canSubmitShortcoming, onStateChange, payload]);

  const updateRow = (id, changes) => {
    if (readOnly) return;
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.id === id ? { ...row, ...changes } : row,
      ),
    );
  };

  const columns = [
    {
      field: "serialNumber",
      headerName: "Sr. No.",
      width: 95,
      sortable: false,
      disableColumnMenu: true,
      valueGetter: (_value, row) =>
        rows.findIndex((item) => item.id === row.id) + 1,
    },
    {
      field: "checklist",
      headerName: "Checklist",
      flex: 1,
      minWidth: 260,
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ row }) => (
        <Box className="scrutiny-checklist-name">
          <Typography>{row.checklist}</Typography>
          <Chip
            size="small"
            label={row.mandatory ? "Mandatory" : "Optional"}
            className={
              row.mandatory
                ? "scrutiny-chip scrutiny-chip--mandatory"
                : "scrutiny-chip scrutiny-chip--optional"
            }
          />
        </Box>
      ),
    },
    {
      field: "checked",
      headerName: "Yes / No",
      width: 150,
      sortable: false,
      disableColumnMenu: true,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row }) => (
        <Checkbox
          checked={Boolean(row.checked)}
          onChange={(event) =>
            updateRow(row.id, { checked: event.target.checked })
          }
          disabled={readOnly}
          inputProps={{ "aria-label": `${row.checklist} compliant` }}
        />
      ),
    },
    {
      field: "finding",
      headerName: "Findings",
      flex: 1,
      minWidth: 300,
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ row }) => {
        const findingRequired = row.mandatory && !row.checked;
        const showError =
          validationAttempted && findingRequired && !row.finding.trim();

        return (
          <TextField
            value={row.finding}
            onChange={(event) =>
              updateRow(row.id, { finding: event.target.value })
            }
            placeholder={
              findingRequired ? "Finding is required" : "Enter finding"
            }
            error={showError}
            disabled={readOnly}
            size="small"
            fullWidth
            className="scrutiny-finding-field"
          />
        );
      },
    },
  ];

  const theme = useMemo(
    () => createTheme({ palette: { mode: themeMode } }),
    [themeMode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="initial-scrutiny-panel">
        <Box className="initial-scrutiny-fields">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={scrutinyDate}
              onChange={(nextDate) => {
                if (nextDate?.isAfter?.(dayjs(), "day")) return;
                setScrutinyDate(nextDate);
              }}
              disableFuture
              maxDate={dayjs()}
              disabled={readOnly}
              slots={{ openPickerIcon: CalendarMonthOutlined }}
              label="Scrutiny Date"
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  error: validationAttempted && !scrutinyDate,
                },
              }}
            />
          </LocalizationProvider>

          <TextField
            className="initial-scrutiny-remarks"
            label="Scrutiny Remarks"
            value={scrutinyRemarks}
            onChange={(event) => setScrutinyRemarks(event.target.value)}
            placeholder="Enter scrutiny remarks"
            multiline
            minRows={3}
            required
            disabled={readOnly}
            error={validationAttempted && !scrutinyRemarks.trim()}
            helperText={
              validationAttempted && !scrutinyRemarks.trim()
                ? "Scrutiny remarks are required"
                : " "
            }
            fullWidth
          />
        </Box>

        <Box className="initial-scrutiny-heading">
          <Box>
            <Typography variant="h6">Initial Scrutiny Checklist</Typography>
            <Typography variant="body2">
              Review every item and record a finding where required.
            </Typography>
          </Box>
          <Chip
            label={
              allMandatoryPassed
                ? "Mandatory checks complete"
                : "Shortcoming required"
            }
            color={allMandatoryPassed ? "success" : "warning"}
            size="small"
          />
        </Box>

        {checklistError && (
          <Alert severity="error" className="initial-scrutiny-alert">
            {checklistError?.response?.data?.message ||
              "Unable to load the initial scrutiny checklist."}
          </Alert>
        )}

        <Paper className="initial-scrutiny-table" elevation={0}>
          <DataGrid
            rows={rows}
            columns={columns}
            pagination
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10, 25]}
            rowHeight={72}
            columnHeaderHeight={56}
            disableRowSelectionOnClick
            autoHeight
            loading={isChecklistFetching}
            slots={{
              loadingOverlay: () => (
                <Box className="initial-scrutiny-loader">
                  <CircularProgress size={28} />
                  <Typography variant="body2">Loading checklist...</Typography>
                </Box>
              ),
            }}
          />
        </Paper>

        {!allMandatoryPassed && !isChecklistFetching && (
          <>
            <Alert severity="warning" className="initial-scrutiny-alert initial-scrutiny-alert--below-table">
              One or more mandatory checklist items are not compliant.
              Submitting will issue a shortcoming notice containing the
              unchecked checklist items.
            </Alert>

            <ShortcomingLetterSection
              applicationId={applicationId}
              value={letterBody}
              onChange={setLetterBody}
              checklistItems={letterChecklistItems}
              missingDocumentsHtml={missingDocumentsHtml}
              readOnly={readOnly}
            />
          </>
        )}

        <ShortcomingHistory applicationId={applicationId} />
      </Box>
    </ThemeProvider>
  );
});

InitialScrutiny.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  readOnly: PropTypes.bool,
  onStateChange: PropTypes.func,
};

export default InitialScrutiny;
