import {
  Alert,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useCallback, useMemo, useState } from "react";
import { getInvestmentProposalShortcomingHistory } from "../../../api/dashboard/investmentWorkflow";
import { absolutizeLetterHtmlUrls } from "../../../api/dashboard/shortcomingLetter";
import {
  downloadAuthenticatedFile,
  viewAuthenticatedFile,
} from "../../../helper/authenticatedFile";
import { decryptPayload } from "../../../helper/encryptPayload";
import { CustomFooter } from "../../../utils/CustomFooterDG";
import "./index.css";

const formatDateTime = (value) => {
  if (!value) return "-";
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) return value;
  return parsedDate.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const formatDate = (value) => {
  if (!value) return "-";
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) return value;
  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusColor = (status) => {
  if (status === "Closed") return "success";
  if (status === "Responded") return "info";
  return "warning";
};

export default function ShortcomingHistory({ applicationId }) {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedResponse, setSelectedResponse] = useState(null);

  const { data: response, isFetching, error } = useQuery({
    queryKey: [
      "investment-proposal-shortcoming-history",
      {
        applicationId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
      },
    ],
    queryFn: getInvestmentProposalShortcomingHistory,
    enabled: applicationId !== null && applicationId !== undefined,
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: true,
  });

  const payload = useMemo(
    () => (response ? decryptPayload(response.data) : null),
    [response],
  );
  const rows = Array.isArray(payload?.data)
    ? payload.data
    : Array.isArray(payload)
      ? payload
      : [];
  const totalCount = Number(payload?.totalCount ?? rows.length);

  const handleViewRequest = useCallback((row) => {
    setSelectedRequest({
      ...row,
      resolvedLetterHtml: row.letterHtml
        ? absolutizeLetterHtmlUrls(row.letterHtml)
        : "",
    });
  }, []);

  const columns = useMemo(
    () => [
      {
        field: "noticeNumber",
        headerName: "Notice Number",
        minWidth: 190,
        flex: 1,
        sortable: false,
        valueGetter: (_value, row) =>
          row.noticeNumber || row.referenceNumber || "-",
      },
      {
        field: "issuedOn",
        headerName: "Issued Date",
        minWidth: 190,
        flex: 1,
        sortable: false,
        valueGetter: (value) => formatDateTime(value),
      },
      {
        field: "issuedByUserName",
        headerName: "Issuing Officer",
        minWidth: 190,
        flex: 1,
        sortable: false,
        valueGetter: (value) => value || "-",
      },
      {
        field: "scrutinyDate",
        headerName: "Scrutiny Date",
        minWidth: 150,
        flex: 0.8,
        sortable: false,
        valueGetter: (value) => formatDate(value),
      },
      {
        field: "scrutinyRemarks",
        headerName: "Scrutiny Remarks",
        minWidth: 240,
        flex: 1.2,
        sortable: false,
        valueGetter: (value) => value || "-",
      },
      {
        field: "status",
        headerName: "Status",
        minWidth: 210,
        flex: 1,
        sortable: false,
        renderCell: ({ row }) => (
          <Box>
            <Chip
              size="small"
              color={statusColor(row.status)}
              label={row.status || "Issued"}
            />
            {!row.respondedAt && (
              <Typography className="shortcoming-history-awaiting">
                Awaiting applicant response
              </Typography>
            )}
          </Box>
        ),
      },
      {
        field: "actions",
        headerName: "Actions",
        minWidth: 310,
        flex: 1.3,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="contained"
              onClick={() => handleViewRequest(row)}
            >
              View Request
            </Button>
            <Button
              size="small"
              variant="outlined"
              disabled={!row.respondedAt}
              onClick={() => setSelectedResponse(row)}
            >
              View Applicant Response
            </Button>
          </Stack>
        ),
      },
    ],
    [handleViewRequest],
  );

  const accessDenied = [401, 403].includes(error?.response?.status);
  const responseDocuments = Array.isArray(selectedResponse?.responseDocuments)
    ? selectedResponse.responseDocuments
    : [];

  return (
    <Box className="shortcoming-history-section">
      <Box className="shortcoming-history-heading">
        <Box>
          <Typography variant="h6">Shortcoming Notice History</Typography>
          <Typography variant="body2">
            Issued notices and applicant responses for every scrutiny cycle.
          </Typography>
        </Box>
        {!isFetching && !error && (
          <Typography className="shortcoming-history-count">
            Total notices: {totalCount}
          </Typography>
        )}
      </Box>

      {error ? (
        <Alert severity="error">
          {accessDenied
            ? "You do not have access to view shortcoming history."
            : error?.response?.data?.message ||
              "Shortcoming history could not be loaded."}
        </Alert>
      ) : (
        <Paper className="shortcoming-history-table" elevation={0}>
          <DataGrid
            autoHeight
            rows={rows}
            columns={columns}
            getRowId={(row) => row.id}
            loading={isFetching}
            rowHeight={72}
            columnHeaderHeight={52}
            paginationMode="server"
            paginationModel={paginationModel}
            rowCount={Number.isFinite(totalCount) ? totalCount : 0}
            onPaginationModelChange={(nextModel) =>
              setPaginationModel((current) => ({
                page:
                  nextModel.pageSize !== current.pageSize ? 0 : nextModel.page,
                pageSize: nextModel.pageSize,
              }))
            }
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
            localeText={{ noRowsLabel: "No shortcoming notices available" }}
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

      <Dialog
        open={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Shortcoming Request</DialogTitle>
        <DialogContent dividers className="shortcoming-letter-dialog-content">
          <Stack spacing={2}>
            <Box className="shortcoming-request-details">
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Notice Number
                </Typography>
                <Typography>
                  {selectedRequest?.noticeNumber ||
                    selectedRequest?.referenceNumber ||
                    "-"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Scrutiny Date
                </Typography>
                <Typography>{formatDate(selectedRequest?.scrutinyDate)}</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Issued On
                </Typography>
                <Typography>{formatDateTime(selectedRequest?.issuedOn)}</Typography>
              </Box>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Scrutiny Remarks
              </Typography>
              <Typography>
                {selectedRequest?.scrutinyRemarks || "No scrutiny remarks provided."}
              </Typography>
            </Box>
            <Divider />
            <Typography variant="subtitle1" fontWeight={700}>
              Request Letter
            </Typography>
            {selectedRequest?.resolvedLetterHtml ? (
              <iframe
                title="Saved shortcoming request letter"
                srcDoc={selectedRequest.resolvedLetterHtml}
                sandbox=""
                className="shortcoming-letter-frame"
              />
            ) : selectedRequest?.letterUrl ? (
              <Button
                variant="contained"
                onClick={() => viewAuthenticatedFile(selectedRequest.letterUrl)}
              >
                View Request Letter
              </Button>
            ) : (
              <Typography color="text.secondary">
                No saved request letter is available.
              </Typography>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedRequest(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={Boolean(selectedResponse)}
        onClose={() => setSelectedResponse(null)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>Applicant Response</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Responded on
              </Typography>
              <Typography>
                {formatDateTime(selectedResponse?.respondedAt)}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Remarks
              </Typography>
              <Typography>
                {selectedResponse?.responseRemarks || "No remarks provided."}
              </Typography>
            </Box>
            <Divider />
            <Typography variant="subtitle1" fontWeight={700}>
              Response Attachments
            </Typography>
            {responseDocuments.length === 0 ? (
              <Typography color="text.secondary">
                No attachments submitted with this response.
              </Typography>
            ) : (
              responseDocuments.map((document) => (
                <Box
                  key={document.id}
                  className="shortcoming-response-document"
                >
                  <Typography>{document.fileName || "Document"}</Typography>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => viewAuthenticatedFile(document.document)}
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        downloadAuthenticatedFile(
                          document.document,
                          document.fileName,
                        )
                      }
                    >
                      Download
                    </Button>
                  </Stack>
                </Box>
              ))
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedResponse(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

ShortcomingHistory.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
