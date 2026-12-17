import {
  DownloadOutlined,
  OpenInNewOutlined,
  ReceiptLongOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import {
  getInvoiceUrl,
  getPaymentDetail,
  getPaymentSlipUrl,
} from "../../../api/dashboard/payments";
import {
  downloadAuthenticatedFile,
  viewAuthenticatedFile,
} from "../../../helper/authenticatedFile";
import { resolvePayloadData } from "../../../helper/encryptPayload";
import "../Payment/PaymentDialog.css";

const PAYMENT_MENU_ID = 589;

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

const formatDate = (value, includeTime = true) => {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleString(
    undefined,
    includeTime
      ? {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }
      : { day: "2-digit", month: "short", year: "numeric" },
  );
};

const statusColor = (status) => {
  const colors = {
    PaymentPending: "warning",
    UnderVerification: "info",
    Rejected: "error",
    Verified: "success",
    Submitted: "info",
    Approved: "success",
    Paid: "success",
  };
  return colors[status] || "default";
};

export default function ReadOnlyPayment({
  applicationId,
  applicationNumber,
  enabled = false,
}) {
  const notifications = useNotifications();
  const [fileBusy, setFileBusy] = useState("");
  const { data, isFetching, isError, error } = useQuery({
    queryKey: [
      "payment-detail",
      { applicationId, menuId: PAYMENT_MENU_ID },
    ],
    queryFn: getPaymentDetail,
    enabled: enabled && applicationId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const payment = useMemo(
    () => (data ? resolvePayloadData(data.data) : null),
    [data],
  );
  const invoice = payment?.invoice || {};
  const history = Array.isArray(payment?.history) ? payment.history : [];

  const handleFile = async ({ url, fileName, mode, key }) => {
    setFileBusy(key);
    try {
      if (mode === "download") {
        await downloadAuthenticatedFile(url, fileName);
      } else {
        await viewAuthenticatedFile(url);
      }
    } catch (fileError) {
      notifications.show(
        fileError?.response?.data?.message || "Unable to open the document.",
        { severity: "error" },
      );
    } finally {
      setFileBusy("");
    }
  };

  if (isFetching) {
    return (
      <Box className="final-letter-loading">
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Alert severity="error">
        {error?.response?.status === 404
          ? "No invoice has been issued for this application."
          : error?.response?.data?.message || "Unable to load payment details."}
      </Alert>
    );
  }
  if (!payment) {
    return <Alert severity="info">No payment details are available.</Alert>;
  }

  const invoiceUrl = getInvoiceUrl(applicationId, PAYMENT_MENU_ID);

  return (
    <Box className="payment-dialog final-payment-view">
      <Stack spacing={3}>
        <section className="payment-dialog__hero">
          <Box className="payment-dialog__hero-icon">
            <ReceiptLongOutlined />
          </Box>
          <Box className="payment-dialog__hero-copy">
            <Typography variant="overline">Annual Ground Rent Invoice</Typography>
            <Typography variant="h5">
              {invoice.invoiceNumber || "Invoice not available"}
            </Typography>
            <Typography color="text.secondary">
              {payment.applicantName || "-"} · {payment.companyName || "-"}
            </Typography>
          </Box>
          <Box className="payment-dialog__hero-amount">
            <Chip
              label={payment.paymentStatus || invoice.status || "Pending"}
              color={statusColor(payment.paymentStatus || invoice.status)}
              size="small"
            />
            <Typography variant="h4">
              {formatAmount(invoice.amount, invoice.currency)}
            </Typography>
          </Box>
        </section>

        <Box className="payment-dialog__summary-grid">
          {[
            ["Application Number", payment.applicationNumber || applicationNumber],
            ["Invoice Status", invoice.status],
            ["Issued On", formatDate(invoice.issuedAt)],
            ["Paid On", formatDate(invoice.paidAt)],
          ].map(([label, value]) => (
            <Paper
              className="payment-dialog__summary-card"
              variant="outlined"
              key={label}
            >
              <Typography color="text.secondary">{label}</Typography>
              <Typography fontWeight={700}>{value || "-"}</Typography>
            </Paper>
          ))}
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <Button
            variant="outlined"
            startIcon={<VisibilityOutlined />}
            disabled={fileBusy === "invoice-view"}
            onClick={() =>
              handleFile({ url: invoiceUrl, mode: "view", key: "invoice-view" })
            }
          >
            View Invoice
          </Button>
          <Button
            variant="outlined"
            startIcon={<DownloadOutlined />}
            disabled={fileBusy === "invoice-download"}
            onClick={() =>
              handleFile({
                url: invoiceUrl,
                fileName: `${invoice.invoiceNumber || "EPZA-invoice"}.pdf`,
                mode: "download",
                key: "invoice-download",
              })
            }
          >
            Download Invoice
          </Button>
        </Stack>

        <Box>
          <Typography variant="h6">Payment Attempt History</Typography>
          <Typography color="text.secondary" mb={2}>
            Payment submissions and verification details are view-only.
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table sx={{ minWidth: 900 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Attempt</TableCell>
                  <TableCell>Pay Order No.</TableCell>
                  <TableCell>Payment Date</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Verified By</TableCell>
                  <TableCell>Remarks</TableCell>
                  <TableCell align="center">Slip</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {history.length ? (
                  history.map((attempt) => {
                    const slipUrl = getPaymentSlipUrl(
                      attempt.paymentId,
                      PAYMENT_MENU_ID,
                    );
                    const viewKey = `slip-view-${attempt.paymentId}`;
                    const downloadKey = `slip-download-${attempt.paymentId}`;
                    return (
                      <TableRow key={attempt.paymentId} hover>
                        <TableCell>#{attempt.attemptNo}</TableCell>
                        <TableCell>{attempt.payOrderNumber || "-"}</TableCell>
                        <TableCell>{formatDate(attempt.paymentDate, false)}</TableCell>
                        <TableCell>
                          {formatAmount(attempt.amount, invoice.currency)}
                        </TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={attempt.status || "-"}
                            color={statusColor(attempt.status)}
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {attempt.verifiedByName || "-"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {formatDate(attempt.verifiedAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>{attempt.remarks || "-"}</TableCell>
                        <TableCell align="center">
                          <Stack direction="row" justifyContent="center">
                            <Tooltip title="View payment slip">
                              <span>
                                <IconButton
                                  color="primary"
                                  disabled={fileBusy === viewKey}
                                  onClick={() =>
                                    handleFile({
                                      url: slipUrl,
                                      mode: "view",
                                      key: viewKey,
                                    })
                                  }
                                >
                                  {fileBusy === viewKey ? (
                                    <CircularProgress size={20} />
                                  ) : (
                                    <OpenInNewOutlined />
                                  )}
                                </IconButton>
                              </span>
                            </Tooltip>
                            <Tooltip title="Download payment slip">
                              <span>
                                <IconButton
                                  color="primary"
                                  disabled={fileBusy === downloadKey}
                                  onClick={() =>
                                    handleFile({
                                      url: slipUrl,
                                      fileName:
                                        attempt.slipFileName ||
                                        `payment-slip-${attempt.attemptNo}`,
                                      mode: "download",
                                      key: downloadKey,
                                    })
                                  }
                                >
                                  {fileBusy === downloadKey ? (
                                    <CircularProgress size={20} />
                                  ) : (
                                    <DownloadOutlined />
                                  )}
                                </IconButton>
                              </span>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                      No payment attempts are available.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Stack>
    </Box>
  );
}

ReadOnlyPayment.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationNumber: PropTypes.string,
  enabled: PropTypes.bool,
};
