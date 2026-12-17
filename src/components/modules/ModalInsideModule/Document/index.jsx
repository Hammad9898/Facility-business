import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Box,
  Button,
  CssBaseline,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { DataGrid } from "@mui/x-data-grid";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { Col, Row } from "reactstrap";
import { getInvestmentProposalDocuments } from "../../../../api/dashboard/investmentWorkflow";
import { useTheme } from "../../../../context/theme";
import { decryptPayload } from "../../../../helper/encryptPayload";
import { CustomFooter } from "../../../../utils/CustomFooterDG";
import {
  downloadAuthenticatedFile,
  viewAuthenticatedFile,
} from "../../../../helper/authenticatedFile";
import OriginalApplicationDocuments from "./OriginalApplicationDocuments";
import "./index.css";

const getDocumentUrl = (document) =>
  document.document ??
  document.documentUrl ??
  document.documentURL ??
  document.documentLink ??
  document.documentPath ??
  document.fileUrl ??
  document.fileURL ??
  document.filePath ??
  document.attachmentUrl ??
  document.link ??
  document.url ??
  "";

const openDocument = async (document) => {
  const documentUrl = getDocumentUrl(document);
  if (!documentUrl) return;
  await viewAuthenticatedFile(documentUrl);
};

const Document = ({ applicationId }) => {
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortModel, setSortModel] = useState([]);

  const formId = useSelector((state) => state?.form?.formId);
  const resolvedApplicationId = applicationId ?? formId;
  const { themeMode } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPaginationModel((current) => ({ ...current, page: 0 }));
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const { data: response, isFetching, isError, error } = useQuery({
    queryKey: [
      "investment-proposal-documents",
      {
        applicationId: resolvedApplicationId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch,
        sortBy: sortModel[0]?.field,
        sortDirection: sortModel[0]?.sort,
      },
    ],
    queryFn: getInvestmentProposalDocuments,
    keepPreviousData: true,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
    enabled:
      resolvedApplicationId !== undefined &&
      resolvedApplicationId !== null &&
      resolvedApplicationId !== "",
  });

  const payload = useMemo(
    () => (response ? decryptPayload(response.data) : null),
    [response]
  );

  const documentList = useMemo(() => {
    let items = [];
    if (Array.isArray(payload)) items = payload;
    else if (Array.isArray(payload?.data)) items = payload.data;
    else if (Array.isArray(payload?.data?.data)) items = payload.data.data;
    else if (Array.isArray(payload?.data?.documents)) items = payload.data.documents;
    else if (Array.isArray(payload?.documents)) items = payload.documents;
    else if (Array.isArray(payload?.items)) items = payload.items;
    else if (Array.isArray(payload?.records)) items = payload.records;
    else if (Array.isArray(payload?.result)) items = payload.result;

    return items;
  }, [payload]);

  const rows = useMemo(
    () =>
      documentList.map((document) => ({
        ...document,
        id: document.id,
        documentName:
          document.documentName ??
          document["Document Name"] ??
          document.DocumentName ??
          document.name ??
          "-",
        fileName:
          document.fileName ??
          document.documentFileName ??
          document.name ??
          "-",
        documentType: document.documentType || "-",
        referenceNumber: document.referenceNumber || "-",
      })),
    [documentList]
  );

  const totalCount = Number(
    payload?.data?.totalRecords ??
      payload?.data?.totalCount ??
      payload?.totalRecords ??
      payload?.TotalRecords ??
      payload?.totalCount ??
      payload?.TotalCount ??
      rows.length
  );

  const columns = useMemo(
    () => [
      {
        field: "documentName",
        headerName: "Document Name",
        flex: 1,
        minWidth: 200,
        disableColumnMenu: true,
      },
      {
        field: "documentType",
        headerName: "Document Type",
        flex: 1,
        minWidth: 190,
        sortable: false,
        disableColumnMenu: true,
      },
      {
        field: "fileName",
        headerName: "File Name",
        flex: 1,
        minWidth: 250,
        disableColumnMenu: true,
      },
      {
        field: "referenceNumber",
        headerName: "Reference Number",
        flex: 1,
        minWidth: 200,
        sortable: false,
        disableColumnMenu: true,
      },
      {
        field: "actions",
        headerName: "Actions",
        flex: 1,
        minWidth: 245,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Stack direction="row" spacing={1}>
            <Button
              className="dashboard-action-button"
              variant="contained"
              endIcon={<VisibilityIcon fontSize="small" />}
              onClick={() => openDocument(row)}
              disabled={!getDocumentUrl(row)}
            >
              View
            </Button>
            <Button
              className="dashboard-action-button"
              variant="outlined"
              endIcon={<DownloadIcon fontSize="small" />}
              onClick={() =>
                downloadAuthenticatedFile(getDocumentUrl(row), row.fileName)
              }
              disabled={!getDocumentUrl(row)}
            >
              Download
            </Button>
          </Stack>
        ),
      },
    ],
    []
  );

  const theme = useMemo(
    () => createTheme({ palette: { mode: themeMode } }),
    [themeMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Row
        style={{
          paddingLeft: "20px",
          paddingRight: "20px",
          paddingBottom: "20px",
          minHeight: "59vh",
        }}
      >
        <Col lg={12}>
          <Row>
            <Col lg={12} className="mt-4">
              <OriginalApplicationDocuments
                applicationId={resolvedApplicationId}
              />
              <Box className="documents-table-heading">
                <Box>
                  <Typography variant="h6">
                    Additional / Shortcoming Documents
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Documents submitted later against additional-document or
                    shortcoming requests.
                  </Typography>
                </Box>
                <TextField
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search documents"
                  size="small"
                  className="documents-search-field"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
              {isError ? (
                <Alert severity="error">
                  {[401, 403].includes(error?.response?.status)
                    ? "You do not have access to view these documents."
                    : error?.response?.data?.message ||
                      "Documents could not be loaded. Please try again."}
                </Alert>
              ) : (
                <Paper className="documents-table-paper" elevation={0}>
                  <DataGrid
                    autoHeight
                    rowHeight={46}
                    columnHeaderHeight={50}
                    rows={rows}
                    getRowId={(row) => row.id}
                    columns={columns.map((column) => ({
                      ...column,
                      headerClassName:
                        themeMode === "light" ? "custom-header" : "",
                    }))}
                    loading={isFetching}
                    sx={{
                      borderRadius: "20px",
                      "& .MuiDataGrid-cell": {
                        whiteSpace: "normal",
                        wordWrap: "break-word",
                      },
                      backgroundColor:
                        themeMode === "dark" ? "#2F2E2E" : "",
                    }}
                    paginationMode="server"
                    sortingMode="server"
                    sortModel={sortModel}
                    onSortModelChange={(nextSortModel) => {
                      setSortModel(nextSortModel);
                      setPaginationModel((current) => ({
                        ...current,
                        page: 0,
                      }));
                    }}
                    paginationModel={paginationModel}
                    rowCount={Number.isFinite(totalCount) ? totalCount : 0}
                    onPaginationModelChange={(nextPaginationModel) => {
                      setPaginationModel((current) => ({
                        page:
                          nextPaginationModel.pageSize !== current.pageSize
                            ? 0
                            : nextPaginationModel.page,
                        pageSize: nextPaginationModel.pageSize,
                      }));
                    }}
                    pageSizeOptions={[5, 10, 25]}
                    disableRowSelectionOnClick
                    localeText={{ noRowsLabel: "No documents available" }}
                    slots={{
                      footer: () => (
                        <CustomFooter
                          totalCount={Number.isFinite(totalCount) ? totalCount : 0}
                        />
                      ),
                    }}
                  />
                </Paper>
              )}
            </Col>
          </Row>
        </Col>
      </Row>
    </ThemeProvider>
  );
};

Document.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default Document;
