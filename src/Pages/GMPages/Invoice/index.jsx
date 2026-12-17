import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  CssBaseline,
  InputAdornment,
  Paper,
  Tab,
  Tabs,
  TextField,
  Typography,
  createTheme,
  ThemeProvider,
} from "@mui/material";
import {
  ArrowForwardIos,
  ReceiptLongOutlined,
  RefreshOutlined,
  SearchOutlined,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getPayments } from "../../../api/dashboard/payments";
import OpenDialogOnElementClick from "../../../components/elements/OpenDialogOnElementClick";
import PaymentDialog from "../../../components/modules/Payment/PaymentDialog";
import PaymentReceiptButton from "../../../components/modules/Payment/PaymentReceiptButton";
import { useTheme } from "../../../context/theme";
import { getStatusStyles } from "../../../helper/getStatusStyle";
import "./index.css";

const DEFAULT_INVOICE_MENU_ID = 664;

const paymentStatuses = [
  { value: "All", label: "All Invoices" },
  { value: "PaymentPending", label: "Payment Pending" },
  { value: "UnderVerification", label: "Under Verification" },
  { value: "Rejected", label: "Rejected" },
  { value: "Verified", label: "Verified" },
];

const formatAmount = (amount, currency = "USD") => {
  if (amount == null || amount === "") return "-";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(Number(amount));
  } catch {
    return `${currency} ${Number(amount).toLocaleString()}`;
  }
};

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "-";

export default function Invoice() {
  const { themeMode } = useTheme();
  const [searchParams] = useSearchParams();
  const menuId = searchParams.get("M") || DEFAULT_INVOICE_MENU_ID;
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedSearch(search.trim()),
      350,
    );
    return () => window.clearTimeout(timeoutId);
  }, [search]);

  useEffect(() => {
    setPaginationModel((current) => ({ ...current, page: 0 }));
  }, [debouncedSearch, status]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: themeMode === "dark" ? "dark" : "light",
          primary: { main: "#23408e" },
          success: { main: "#2f9e55" },
          warning: { main: "#d6a521" },
        },
      }),
    [themeMode],
  );

  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "invoice-page-payments",
      "list",
      {
        menuId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch,
        status: status === "All" ? undefined : status,
      },
    ],
    queryFn: getPayments,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const rows = useMemo(() => {
    const payload = response?.data?.data;
    const data = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.data)
        ? payload.data
        : [];

    return data.map((item) => ({
      ...item,
      id: item.applicationId ?? item.invoice?.invoiceId,
    }));
  }, [response]);

  const totalCount =
    response?.data?.totalCount ??
    response?.data?.data?.totalRecords ??
    rows.length;

  const columns = useMemo(
    () => [
      {
        field: "applicationNumber",
        headerName: "Application No.",
        minWidth: 190,
        flex: 1,
        disableColumnMenu: true,
      },
      {
        field: "applicant",
        headerName: "Applicant / Company",
        minWidth: 230,
        flex: 1.2,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Box className="invoice-table__stacked-cell">
            <Typography variant="body2" fontWeight={700}>
              {row.applicantName || "-"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.companyName || "-"}
            </Typography>
          </Box>
        ),
      },
      {
        field: "invoiceNumber",
        headerName: "Invoice",
        minWidth: 215,
        flex: 1.1,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Box className="invoice-table__stacked-cell">
            <Typography variant="body2" fontWeight={700}>
              {row.invoice?.invoiceNumber || "-"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.invoice?.feeType || "-"}
            </Typography>
          </Box>
        ),
      },
      {
        field: "amount",
        headerName: "Amount",
        minWidth: 145,
        flex: 0.8,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Typography variant="body2" fontWeight={700}>
            {formatAmount(row.invoice?.amount, row.invoice?.currency)}
          </Typography>
        ),
      },
      {
        field: "issuedAt",
        headerName: "Issued On",
        minWidth: 180,
        flex: 0.9,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => formatDate(row.invoice?.issuedAt),
      },
      {
        field: "attempts",
        headerName: "Attempts",
        minWidth: 95,
        flex: 0.45,
        align: "center",
        headerAlign: "center",
        disableColumnMenu: true,
      },
      {
        field: "paymentStatus",
        headerName: "Status",
        minWidth: 175,
        flex: 0.9,
        disableColumnMenu: true,
        renderCell: ({ value }) => (
          <Chip
            label={value || "-"}
            size="small"
            className="invoice-table__status"
            sx={getStatusStyles(value)}
          />
        ),
      },
      {
        field: "actions",
        headerName: "Action",
        minWidth: 310,
        flex: 1.25,
        sortable: false,
        disableColumnMenu: true,
        renderCell: ({ row }) => (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <OpenDialogOnElementClick
              element={Button}
              elementProps={{
                variant: "contained",
                size: "small",
                className: "invoice-table__action",
                children:
                  row.paymentStatus === "UnderVerification" ? "Review" : "View",
                endIcon: <ArrowForwardIos />,
              }}
              dialog={PaymentDialog}
              refetch={refetch}
              dialogProps={{
                formId: row.applicationId,
                menuId,
                paymentSummary: row,
                subtitle: row.applicationNumber,
                date: row.lastSubmittedAt || row.invoice?.issuedAt,
              }}
            />
            <PaymentReceiptButton
              url={row.receiptPdfUrl}
              receiptNumber={row.receiptNumber}
            />
          </Box>
        ),
      },
    ],
    [menuId, refetch],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="invoice-page">
        <header className="invoice-page__header">
          <Box className="invoice-page__heading">
            <span className="invoice-page__eyebrow">Investment Promotion</span>
            <h1>Invoice Management</h1>
            <Typography color="text.secondary">
              Review invoices, payment submissions and verification history.
            </Typography>
          </Box>
          <Paper className="invoice-page__total" variant="outlined">
            <Box className="invoice-page__total-icon">
              <ReceiptLongOutlined />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">
                Matching invoices
              </Typography>
              <Typography variant="h5" fontWeight={800}>
                {String(totalCount).padStart(2, "0")}
              </Typography>
            </Box>
          </Paper>
        </header>

        <Paper className="invoice-page__panel" elevation={0}>
          <Box className="invoice-page__toolbar">
            <TextField
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search application, invoice, pay order or applicant"
              size="small"
              className="invoice-page__search"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlined />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="outlined"
              startIcon={
                isFetching ? <CircularProgress size={16} /> : <RefreshOutlined />
              }
              onClick={() => refetch()}
              disabled={isFetching}
            >
              Refresh
            </Button>
          </Box>

          <Tabs
            value={status}
            onChange={(_event, value) => setStatus(value)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            className="invoice-page__tabs"
          >
            {paymentStatuses.map((paymentStatus) => (
              <Tab
                key={paymentStatus.value}
                value={paymentStatus.value}
                label={paymentStatus.label}
              />
            ))}
          </Tabs>

          {isError ? (
            <Alert severity="error" className="invoice-page__alert">
              {error?.response?.data?.message || "Unable to load invoices."}
            </Alert>
          ) : (
            <Box className="invoice-page__grid">
              <DataGrid
                rows={rows}
                columns={columns}
                loading={isLoading || isFetching}
                pagination
                paginationMode="server"
                paginationModel={paginationModel}
                onPaginationModelChange={(nextModel) =>
                  setPaginationModel((current) => ({
                    ...nextModel,
                    page:
                      nextModel.pageSize !== current.pageSize
                        ? 0
                        : nextModel.page,
                  }))
                }
                rowCount={totalCount}
                pageSizeOptions={[5, 10, 20, 50]}
                rowHeight={68}
                columnHeaderHeight={54}
                disableRowSelectionOnClick
                localeText={{ noRowsLabel: "No invoices found" }}
              />
            </Box>
          )}
        </Paper>
      </Box>
    </ThemeProvider>
  );
}
