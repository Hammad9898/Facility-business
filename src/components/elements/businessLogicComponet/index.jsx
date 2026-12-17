import { CalendarMonthOutlined } from "@mui/icons-material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Badge,
  Box,
  IconButton,
  Paper,
  Skeleton,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import { Col, Row } from "reactstrap";
import { CustomFooter } from "../../../utils/CustomFooterDG";
import AccordianIcon from "./../../../assets/images/accordian-icon.svg";
import AccordianIconWhite from "./../../../assets/images/accordian-icon-white.svg";
import ChevronDown from "../../../assets/images/ChevronDown.svg";
import ChevronDownWhite from "../../../assets/images/ChevronDownWhite.svg";
import "./index.css";
import { useTheme } from "../../../context/theme";
import SearchInput from "../FilterOptions/SearchInput";
import SelectInput from "../FilterOptions/SelectInput";

export const NewIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth="1.5"
    stroke="currentColor"
    className="size-4"
    width={20}
    height={20}
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m19.5 8.25-7.5 7.5-7.5-7.5"
    />
  </svg>
);

export default function BusinessLogicComponet({
  columns,
  title,
  row,
  role,
  paginationModel,
  setPaginationModel,
  totalCount,
  expanded: controlledExpanded,
  onExpandedChange,
  isLoading = false,
  searchValue,
  onSearchChange,
  errorMessage,
  filterValue,
  onFilterChange,
  filterOptions,
  filterPlaceholder = "Application Type",
}) {
  const { themeMode } = useTheme();

  const [internalExpanded, setInternalExpanded] = useState(true);
  const [applicationType, setApplicationType] = useState("All");
  const [startDate, setStartDate] = useState(null);
  const [internalSearchTerm, setInternalSearchTerm] = useState("");
  // const [paginationModel, setPaginationModel] = useState({
  //   pageSize: 5,
  //   page: 0,
  // });
  const [expandedRowIds, setExpandedRowIds] = useState([]); // NEW: track expanded rows

  const rows = useMemo(() => (Array.isArray(row) ? row : []), [row]);

  const isFilterControlled = typeof filterValue === "string";
  const selectedFilter = isFilterControlled ? filterValue : applicationType;
  const handleTypeChange = (event) => {
    const nextValue = event.target.value;
    if (!isFilterControlled) setApplicationType(nextValue);
    onFilterChange?.(nextValue);
  };
  const isSearchControlled = typeof searchValue === "string";
  const searchTerm = isSearchControlled ? searchValue : internalSearchTerm;
  const handleSearchChange = (event) => {
    const nextValue = event.target.value;
    if (!isSearchControlled) setInternalSearchTerm(nextValue);
    onSearchChange?.(nextValue);
  };
  const toggleExpand = (id) => {
    setExpandedRowIds((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };
  //
  //--- Filter logic ---
  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      const matchesType =
        isFilterControlled ||
        selectedFilter === "All" ||
        r.applicationType === selectedFilter;

      let withinDate = true;
      if (startDate && r.submissionDate) {
        const rowDate = new Date(r.submissionDate);
        if (isNaN(rowDate.getTime())) return false;
        const start = startDate.isValid()
          ? startDate.startOf("day").toDate()
          : null;
        const normalizedRowDate = new Date(
          rowDate.getFullYear(),
          rowDate.getMonth(),
          rowDate.getDate()
        );
        withinDate = start && normalizedRowDate >= start;
      }

      const matchesSearch =
        isSearchControlled ||
        !searchTerm ||
        (r.companyName &&
          r.companyName.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (r.applicationType &&
          r.applicationType.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchesType && withinDate && matchesSearch;
    });
  }, [
    rows,
    selectedFilter,
    startDate,
    searchTerm,
    isSearchControlled,
    isFilterControlled,
  ]);

  const processedRows = useMemo(() => {
    const flattenRows = (rows, parentId = null, depth = 0) => {
      const result = [];
      rows.forEach((row) => {
        result.push({ ...row, parentId, depth, isChild: !!parentId });
        if (expandedRowIds.includes(row.id) && row.children?.length) {
          const childRows = flattenRows(row.children, row.id, depth + 1);
          result.push(...childRows);
        }
      });
      return result;
    };

    return flattenRows(filteredRows);
  }, [filteredRows, expandedRowIds]);
  //
  // --- Columns with expand button & dynamic ---
  const nestedColumns = useMemo(
    () => [
      {
        field: "expand",
        headerName: "",
        sortable: false,
        width: 60,
        renderCell: (params) => {
          const row = params.row;
          if (row.children?.length) {
            return (
              <IconButton size="small" onClick={() => toggleExpand(row.id)}>
                {expandedRowIds.includes(row.id) ? (
                  <ExpandMoreIcon />
                ) : (
                  <ChevronRightIcon />
                )}
              </IconButton>
            );
          }
          return null;
        },
      },
      ...columns.map((col) => ({
        ...col,
        renderCell: (params) => {
          const paddingLeft = params.row.depth * 4;
          return (

            <Box sx={{ pl: paddingLeft }}>
              {col.renderCell ? col.renderCell(params) : params.value}
            </Box>
          );
        },
      })),
    ],
    [columns, expandedRowIds]
  );

  const badgeCount = String(totalCount ?? filteredRows.length).padStart(2, "0");

  if (role === "gm") {
    return <></>;
  }

  const isControlled = typeof controlledExpanded === "boolean";
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  const handleAccordionChange = (_event, nextExpanded) => {
    if (!isControlled) {
      setInternalExpanded(nextExpanded);
    }
    onExpandedChange?.(nextExpanded);
  };

  return (
    <Accordion
      className="dashboard-accordion"
      expanded={isExpanded}
      onChange={handleAccordionChange}
    >
      <AccordionSummary
        className="dashboard-accordion__summary"
        expandIcon={
          <img
            src={themeMode === "dark" ? ChevronDownWhite : ChevronDown}
            alt="Expand"
          />
        }
      >
        <div className="dashboard-accordion__heading">
          {isLoading ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Skeleton variant="text" width={386} height={46} />
              <Skeleton variant="circular" width={30} height={30} />
            </Box>
          ) : (
            <>
              <img
                src={themeMode === "dark" ? AccordianIconWhite : AccordianIcon}
                alt="accordian-icon"
                className="dashboard-accordion__leading-icon"
              />

              <span className="accordain-title">{title}</span>
              <Badge
                className="dashboard-accordion__badge"
                badgeContent={badgeCount}
                sx={{
                  "& .MuiBadge-badge": {
                    minWidth: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    backgroundColor: "#34C759",
                    color: "#fff",
                  },
                }}
              ></Badge>
            </>
          )}
        </div>
      </AccordionSummary>
      <AccordionDetails className="dashboard-accordion__details">
        <Col lg={12}>
          <Box>
            <Row className="dashboard-filters align-items-center">
              {/* Search */}
              <Col
                xl={5}
                lg={12}
                md={12}
                sm={12}
                className="mb-lg-3 mb-xl-0 mb-md-3"
              >
                <SearchInput
                  value={searchTerm}
                  onChange={handleSearchChange}
                  themeMode={themeMode}
                />
              </Col>

              <Col xl={3} lg={6} md={6} sm={12} className="mt-3 mt-xl-0">
                <SelectInput
                  value={selectedFilter}
                  onChange={handleTypeChange}
                  placeholder={filterPlaceholder}
                  themeMode={themeMode}
                  IconComponent={NewIcon}
                  options={
                    filterOptions || [
                      { value: "All", label: "All" },
                      { value: "Sale transfer", label: "Sale transfer" },
                      { value: "New Allotment", label: "New Allotment" },
                    ]
                  }
                />
              </Col>

              {/* Start date */}
              <Col xl={4} lg={6} md={6} sm={12} className="mt-3 mt-xl-0">
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    value={startDate}
                    onChange={(newValue) => setStartDate(newValue)}
                    slots={{ openPickerIcon: CalendarMonthOutlined }}
                    label="Date"
                    slotProps={{
                      textField: {
                        className: "dashboard-filter dashboard-filter--date",
                        fullWidth: true,
                        variant: "outlined",
                        sx: {
                          "& .MuiOutlinedInput-root": {
                            height: 54,
                            borderRadius: "10px",
                            backgroundColor:
                              themeMode === "light" ? "#ffffff" : "inherit",
                          },
                        },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Col>
            </Row>

            {/* Table */}
            <Col lg={12} className="p-0 mt-3">
              <Paper className="dashboard-table" sx={{ width: "100%" }}>
                {errorMessage ? (
                  <Alert severity="error">{errorMessage}</Alert>
                ) : isLoading ? (
                  <Skeleton variant="rectangular" height={300} />
                ) : (
                  <DataGrid
                    className="dashboard-data-grid"
                    rows={processedRows}
                    columns={nestedColumns}
                    pagination
                    paginationMode="server"
                    getRowId={(row) => {
                      const path = row.parentId
                        ? `${row.parentId}-${row.id}`
                        : `${row.id}`;
                      return path;
                    }}
                    rowHeight={60}
                    columnHeaderHeight={54}
                    disableRowSelectionOnClick
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pageSizeOptions={[5, 10, 25]}
                    rowCount={totalCount}
                    slots={{
                      footer: () => (
                        <CustomFooter totalCount={totalCount ?? filteredRows.length} />
                      ),
                    }}
                  />
                )}
              </Paper>
            </Col>
          </Box>
        </Col>
      </AccordionDetails>
    </Accordion>
  );
}

BusinessLogicComponet.propTypes = {
  columns: PropTypes.array.isRequired,
  title: PropTypes.string.isRequired,
  row: PropTypes.array.isRequired,
  show: PropTypes.bool,
  role: PropTypes.string,
  paginationModel: PropTypes.shape({
    page: PropTypes.number.isRequired,
    pageSize: PropTypes.number.isRequired,
  }),
  setPaginationModel: PropTypes.func,
  totalCount: PropTypes.number,
  expanded: PropTypes.bool,
  onExpandedChange: PropTypes.func,
  isLoading: PropTypes.bool,
  searchValue: PropTypes.string,
  onSearchChange: PropTypes.func,
  errorMessage: PropTypes.string,
  filterValue: PropTypes.string,
  onFilterChange: PropTypes.func,
  filterOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ),
  filterPlaceholder: PropTypes.string,
};
