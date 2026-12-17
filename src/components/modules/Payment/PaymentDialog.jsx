import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  DownloadOutlined,
  OpenInNewOutlined,
  ReceiptLongOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { ContentState, EditorState, convertFromHTML, convertToRaw } from "draft-js";
import draftToHtml from "draftjs-to-html";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import {
  approvePayment,
  getInvoiceUrl,
  getPaymentDetail,
  getPaymentSlipUrl,
  rejectPayment,
  updatePaymentReceiptRemarks,
} from "../../../api/dashboard/payments";
import {
  downloadAuthenticatedFile,
  viewAuthenticatedFile,
} from "../../../helper/authenticatedFile";
import UIDialog from "../../elements/Dialog";
import "./PaymentDialog.css";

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
  return new Date(value).toLocaleString(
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

const formatReceiptDate = (value) => {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(/ /g, "-");
};

const statusColor = (status) => {
  const colors = {
    PaymentPending: "warning",
    UnderVerification: "info",
    Rejected: "error",
    Verified: "success",
    Submitted: "info",
    Approved: "success",
  };
  return colors[status] || "default";
};

const remarksToPlainText = (value = "") => {
  if (!value || typeof document === "undefined") return value || "-";
  const container = document.createElement("div");
  container.innerHTML = value;
  return container.textContent || container.innerText || "-";
};

const toEditorState = (html = "") => {
  const blocks = convertFromHTML(html || "<p></p>");
  return EditorState.createWithContent(
    ContentState.createFromBlockArray(blocks.contentBlocks, blocks.entityMap),
  );
};

const resolveReceiptAssetUrls = (html = "") => {
  if (!html || typeof window === "undefined") return html;

  try {
    const apiOrigin = new URL(
      import.meta.env.VITE_API_URL || window.location.origin,
      window.location.origin,
    ).origin;

    return html.replace(
      /(\bsrc\s*=\s*["'])(\/(?!\/)[^"']*)(["'])/gi,
      (_match, prefix, path, suffix) =>
        `${prefix}${apiOrigin}${path}${suffix}`,
    );
  } catch {
    return html;
  }
};

export default function PaymentDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  menuId,
  paymentSummary,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const resolvedMenuId =
    menuId ?? new URLSearchParams(window.location.search).get("M");
  const [decisionRemarks, setDecisionRemarks] = useState("");
  const [draftTab, setDraftTab] = useState(0);
  const [letterBody, setLetterBody] = useState("");
  const [letterEditorState, setLetterEditorState] = useState(() =>
    EditorState.createEmpty(),
  );
  const [receiptTab, setReceiptTab] = useState(0);
  const [receiptOverride, setReceiptOverride] = useState(null);
  const [receiptRemarks, setReceiptRemarks] = useState("");
  const [fileBusy, setFileBusy] = useState("");

  const {
    data: detailResponse,
    isFetching,
    isError,
    error,
    refetch: refetchDetail,
  } = useQuery({
    queryKey: [
      "payment-detail",
      { applicationId: formId, menuId: resolvedMenuId },
    ],
    queryFn: getPaymentDetail,
    enabled: open && formId != null && resolvedMenuId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const payment = detailResponse?.data?.data || paymentSummary;
  const invoice = payment?.invoice || {};
  const history = useMemo(
    () => (Array.isArray(payment?.history) ? payment.history : []),
    [payment?.history],
  );
  const receipt = receiptOverride || payment?.receipt || null;
  const receiptDraft = payment?.receiptPreview || null;
  const receiptPdfUrl = receipt?.pdfUrl || payment?.receiptPdfUrl || "";
  const remarksCharacterCount = decisionRemarks.length;
  const rejectionReason = decisionRemarks.trim();
  const receiptPreviewHtml = resolveReceiptAssetUrls(receipt?.renderedHtml || "");
  const draftPreviewHtml = resolveReceiptAssetUrls(letterBody);

  useEffect(() => {
    const defaultLetter = payment?.receiptPreview?.renderedHtml || "";
    setLetterBody(defaultLetter);
    setLetterEditorState(toEditorState(defaultLetter));
    setDraftTab(0);
  }, [formId, payment?.receiptPreview?.renderedHtml]);

  useEffect(() => {
    setReceiptOverride(null);
    setReceiptRemarks(payment?.receipt?.remarks || "");
    setReceiptTab(0);
  }, [formId, payment?.receipt]);

  const refreshPaymentData = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["payment-detail"] }),
      queryClient.invalidateQueries({ queryKey: ["dashboard-menu-applications"] }),
      queryClient.invalidateQueries({ queryKey: ["invoice-page-payments"] }),
      refetch(),
    ]);
  };

  const actionMutation = useMutation({
    mutationFn: ({ action }) => {
      const payload = {
        paymentId: payment?.pendingPaymentId,
        menuId: resolvedMenuId,
      };
      return action === "approve"
        ? approvePayment({
            ...payload,
            remarks: decisionRemarks.trim(),
            body: letterBody,
          })
        : rejectPayment({ ...payload, reason: rejectionReason });
    },
    onSuccess: async (response, variables) => {
      notifications.show(
        response?.data?.message ||
          `Payment ${variables.action === "approve" ? "approved" : "rejected"}.`,
        { severity: "success" },
      );
      setDecisionRemarks("");
      await refreshPaymentData();
    },
    onError: async (mutationError) => {
      if (mutationError?.response?.status === 409) {
        await refetchDetail();
        await refreshPaymentData();
      }
      notifications.show(
        mutationError?.response?.data?.message ||
          mutationError?.message ||
          "Unable to update the payment.",
        { severity: "error" },
      );
    },
  });

  const receiptRemarksMutation = useMutation({
    mutationFn: updatePaymentReceiptRemarks,
    onSuccess: (response) => {
      const updatedReceipt = response?.data?.data;
      if (updatedReceipt) {
        setReceiptOverride(updatedReceipt);
        setReceiptRemarks(updatedReceipt.remarks || "");
      }
      setReceiptTab(0);
      notifications.show(
        response?.data?.message || "Receiving letter remarks updated.",
        { severity: "success" },
      );
      queryClient.invalidateQueries({ queryKey: ["payment-detail"] });
    },
    onError: (mutationError) => {
      notifications.show(
        mutationError?.response?.data?.message ||
          "Unable to update the receiving letter remarks.",
        { severity: "error" },
      );
    },
  });

  const handleFile = async ({ url, fileName, mode, key }) => {
    if (!url) return;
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

  const invoiceUrl = getInvoiceUrl(formId, resolvedMenuId);
  const formattedHeaderDate = formatDate(date, false);
  const canVerify = Boolean(payment?.canVerify && payment?.pendingPaymentId);
  const isActing = actionMutation.isPending;

  const handleReceiptRemarksCancel = () => {
    setReceiptRemarks(receipt?.remarks || "");
    setReceiptTab(0);
  };

  const handleLetterChange = (nextEditorState) => {
    setLetterEditorState(nextEditorState);
    setLetterBody(
      draftToHtml(convertToRaw(nextEditorState.getCurrentContent())),
    );
  };

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={subtitle}
      date={formattedHeaderDate}
      dialogTitle="Payment Verification"
      loading={isActing}
      PaperProps={{ className: "payment-dialog__paper" }}
      actions={
        <Stack
          direction={{ xs: "column-reverse", sm: "row" }}
          spacing={1.5}
          justifyContent="flex-end"
          width="100%"
        >
          <Button variant="outlined" onClick={() => setOpen(false)}>
            Close
          </Button>
          {canVerify && (
            <>
              <Button
                color="error"
                variant="outlined"
                disabled={isActing || !rejectionReason}
                onClick={() => actionMutation.mutate({ action: "reject" })}
              >
                Reject Payment
              </Button>
              <Button
                variant="contained"
                disabled={isActing}
                onClick={() => actionMutation.mutate({ action: "approve" })}
              >
                Approve Payment
              </Button>
            </>
          )}
        </Stack>
      }
    >
      <Box className="payment-dialog">
        {isFetching && !detailResponse ? (
          <Box className="payment-dialog__loading">
            <CircularProgress />
          </Box>
        ) : isError ? (
          <Alert severity="error">
            {error?.response?.status === 404
              ? "No invoice has been issued for this application."
              : error?.response?.data?.message || "Unable to load payment details."}
          </Alert>
        ) : (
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
                  {payment?.applicantName || "-"} · {payment?.companyName || "-"}
                </Typography>
              </Box>
              <Box className="payment-dialog__hero-amount">
                <Chip
                  label={payment?.paymentStatus || invoice.status || "Pending"}
                  color={statusColor(payment?.paymentStatus)}
                  size="small"
                />
                <Typography variant="h4">
                  {formatAmount(invoice.amount, invoice.currency)}
                </Typography>
                <Typography color="text.secondary">
                  {invoice.feeType || "Invoice amount"}
                </Typography>
              </Box>
            </section>

            <Box className="payment-dialog__summary-grid">
              <Paper className="payment-dialog__summary-card" variant="outlined">
                <Typography color="text.secondary">Application Number</Typography>
                <Typography fontWeight={700}>
                  {payment?.applicationNumber || subtitle || "-"}
                </Typography>
              </Paper>
              <Paper className="payment-dialog__summary-card" variant="outlined">
                <Typography color="text.secondary">Invoice Status</Typography>
                <Typography fontWeight={700}>{invoice.status || "-"}</Typography>
              </Paper>
              <Paper className="payment-dialog__summary-card" variant="outlined">
                <Typography color="text.secondary">Issued On</Typography>
                <Typography fontWeight={700}>{formatDate(invoice.issuedAt)}</Typography>
              </Paper>
              <Paper className="payment-dialog__summary-card" variant="outlined">
                <Typography color="text.secondary">Submission Attempts</Typography>
                <Typography fontWeight={700}>{payment?.attempts ?? history.length}</Typography>
              </Paper>
              {invoice.paidAt && (
                <Paper className="payment-dialog__summary-card" variant="outlined">
                  <Typography color="text.secondary">Paid On</Typography>
                  <Typography fontWeight={700}>{formatDate(invoice.paidAt)}</Typography>
                </Paper>
              )}
            </Box>

            {payment?.lastRejectionReason && (
              <Alert severity="warning">
                <strong>Last rejection reason:</strong>{" "}
                {payment.lastRejectionReason}
              </Alert>
            )}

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

            {receiptDraft && canVerify && (
              <Paper
                className="payment-dialog__receipt-card"
                variant="outlined"
              >
                <Box className="payment-dialog__receipt-header">
                  <Box>
                    <Typography variant="overline" color="text.secondary">
                      Payment Receiving Letter
                    </Typography>
                    <Typography variant="h6">
                      {receiptDraft.receiptNumber || "Draft Letter"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Edit and review the letter before approving the payment.
                    </Typography>
                  </Box>
                </Box>

                <Box className="payment-dialog__receipt-tabs">
                  <Tabs
                    value={draftTab}
                    onChange={(_event, nextTab) => setDraftTab(nextTab)}
                    variant="scrollable"
                    scrollButtons="auto"
                  >
                    <Tab label="Edit Letter" />
                    <Tab label="Preview Letter" />
                  </Tabs>

                  {draftTab === 0 ? (
                    <Box className="payment-dialog__letter-editor">
                      <Editor
                        editorState={letterEditorState}
                        onEditorStateChange={handleLetterChange}
                        toolbar={{
                          options: [
                            "inline",
                            "blockType",
                            "list",
                            "textAlign",
                            "link",
                            "history",
                          ],
                        }}
                        toolbarClassName="payment-dialog__letter-toolbar"
                        editorClassName="payment-dialog__letter-input"
                      />
                    </Box>
                  ) : draftPreviewHtml ? (
                    <Box
                      className="payment-dialog__receipt-preview"
                      dangerouslySetInnerHTML={{ __html: draftPreviewHtml }}
                    />
                  ) : (
                    <Alert severity="info">
                      The receiving letter preview is not available.
                    </Alert>
                  )}
                </Box>
              </Paper>
            )}

            {receipt && (
              <Paper
                className="payment-dialog__receipt-card"
                variant="outlined"
              >
                <Box className="payment-dialog__receipt-header">
                  <Box>
                    <Typography variant="overline" color="text.secondary">
                      Payment Receiving Letter
                    </Typography>
                    <Typography variant="h6">
                      {receipt.receiptNumber || payment?.receiptNumber || "-"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Issued: {formatReceiptDate(receipt.receiptDate)}
                    </Typography>
                  </Box>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityOutlined />}
                      disabled={!receiptPdfUrl || fileBusy === "receipt-view"}
                      onClick={() =>
                        handleFile({
                          url: receiptPdfUrl,
                          mode: "view",
                          key: "receipt-view",
                        })
                      }
                    >
                      View Letter
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<DownloadOutlined />}
                      disabled={!receiptPdfUrl || fileBusy === "receipt-download"}
                      onClick={() =>
                        handleFile({
                          url: receiptPdfUrl,
                          fileName: `${receipt.receiptNumber || payment?.receiptNumber || "payment-receiving-letter"}.pdf`,
                          mode: "download",
                          key: "receipt-download",
                        })
                      }
                    >
                      Download PDF
                    </Button>
                  </Stack>
                </Box>

                <Box className="payment-dialog__receipt-tabs">
                  <Tabs
                    value={receiptTab}
                    onChange={(_event, nextTab) => {
                      setReceiptRemarks(receipt?.remarks || "");
                      setReceiptTab(nextTab);
                    }}
                    variant="scrollable"
                    scrollButtons="auto"
                  >
                    <Tab label="Preview Letter" />
                    {receipt.canEditRemarks && <Tab label="Edit Remarks" />}
                  </Tabs>

                  {receiptTab === 0 ? (
                    receiptPreviewHtml ? (
                      <Box
                        className="payment-dialog__receipt-preview"
                        dangerouslySetInnerHTML={{ __html: receiptPreviewHtml }}
                      />
                    ) : (
                      <Alert severity="info">
                        The receiving letter preview is not available.
                      </Alert>
                    )
                  ) : (
                    receipt.canEditRemarks && (
                      <Box className="payment-dialog__receipt-editor">
                        <Typography variant="subtitle1" fontWeight={700}>
                          Receiving Letter Remarks
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          Only the remarks are editable. The rest of the letter is
                          generated by the system.
                        </Typography>
                        <TextField
                          multiline
                          minRows={5}
                          fullWidth
                          value={receiptRemarks}
                          onChange={(event) =>
                            setReceiptRemarks(event.target.value.slice(0, 500))
                          }
                          placeholder="Enter receiving letter remarks..."
                          helperText={`${receiptRemarks.length}/500 characters`}
                        />
                        <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                          <Button
                            variant="outlined"
                            disabled={receiptRemarksMutation.isPending}
                            onClick={handleReceiptRemarksCancel}
                          >
                            Cancel
                          </Button>
                          <Button
                            variant="contained"
                            disabled={receiptRemarksMutation.isPending}
                            onClick={() =>
                              receiptRemarksMutation.mutate({
                                applicationId: formId,
                                menuId: resolvedMenuId,
                                remarks: receiptRemarks,
                              })
                            }
                          >
                            {receiptRemarksMutation.isPending
                              ? "Saving..."
                              : "Save Remarks"}
                          </Button>
                        </Stack>
                      </Box>
                    )
                  )}
                </Box>
              </Paper>
            )}

            {canVerify && (
              <Paper className="payment-dialog__action-card" variant="outlined">
                <Typography variant="h6">Verification Decision</Typography>
                <Typography color="text.secondary" mb={2}>
                  Remarks are optional for approval and required for rejection.
                </Typography>
                <TextField
                  multiline
                  minRows={4}
                  fullWidth
                  value={decisionRemarks}
                  onChange={(event) =>
                    setDecisionRemarks(event.target.value.slice(0, 500))
                  }
                  placeholder="Remarks / rejection reason"
                  helperText={`${remarksCharacterCount}/500 characters`}
                />
              </Paper>
            )}

            <Divider />

            <Box>
              <Typography variant="h6">Payment Attempt History</Typography>
              <Typography color="text.secondary" mb={2}>
                All applicant submissions are retained, newest attempt first.
              </Typography>
              <TableContainer component={Paper} variant="outlined" className="payment-history">
                <Table sx={{ minWidth: 900 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Attempt</TableCell>
                      <TableCell>Pay Order No.</TableCell>
                      <TableCell>Payment Date</TableCell>
                      <TableCell>Amount</TableCell>
                      <TableCell>Submitted</TableCell>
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
                          resolvedMenuId,
                        );
                        const slipViewKey = `slip-view-${attempt.paymentId}`;
                        const slipDownloadKey = `slip-download-${attempt.paymentId}`;
                        return (
                          <TableRow key={attempt.paymentId} hover>
                            <TableCell>#{attempt.attemptNo}</TableCell>
                            <TableCell>{attempt.payOrderNumber || "-"}</TableCell>
                            <TableCell>{formatDate(attempt.paymentDate, false)}</TableCell>
                            <TableCell>
                              {formatAmount(attempt.amount, invoice.currency)}
                            </TableCell>
                            <TableCell>{formatDate(attempt.submittedAt)}</TableCell>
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
                            <TableCell className="payment-history__remarks">
                              {remarksToPlainText(attempt.remarks)}
                            </TableCell>
                            <TableCell align="center">
                              <Stack direction="row" justifyContent="center">
                                <Tooltip title={`View ${attempt.slipFileName || "payment slip"}`}>
                                  <span>
                                    <IconButton
                                      color="primary"
                                      disabled={!slipUrl || fileBusy === slipViewKey}
                                      onClick={() =>
                                        handleFile({
                                          url: slipUrl,
                                          mode: "view",
                                          key: slipViewKey,
                                        })
                                      }
                                    >
                                      {fileBusy === slipViewKey ? (
                                        <CircularProgress size={20} />
                                      ) : (
                                        <OpenInNewOutlined />
                                      )}
                                    </IconButton>
                                  </span>
                                </Tooltip>
                                <Tooltip title={`Download ${attempt.slipFileName || "payment slip"}`}>
                                  <span>
                                    <IconButton
                                      color="primary"
                                      disabled={!slipUrl || fileBusy === slipDownloadKey}
                                      onClick={() =>
                                        handleFile({
                                          url: slipUrl,
                                          fileName:
                                            attempt.slipFileName ||
                                            `payment-slip-${attempt.attemptNo}`,
                                          mode: "download",
                                          key: slipDownloadKey,
                                        })
                                      }
                                    >
                                      {fileBusy === slipDownloadKey ? (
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
                        <TableCell colSpan={9} align="center" sx={{ py: 5 }}>
                          No payment attempts have been submitted yet.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        )}
      </Box>
    </UIDialog>
  );
}

PaymentDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  paymentSummary: PropTypes.object,
};
