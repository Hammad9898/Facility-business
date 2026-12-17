import { Alert, Box, Button, CircularProgress, Tab, Tabs, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Col } from "reactstrap";
import { getApplicationAllotments } from "../../../api/dashboard/allotment";
import {
  forwardProvisionalApproval,
  getApplicationReview,
  getProvisionalApprovalLetter,
} from "../../../api/dashboard/investmentWorkflow";
import { decryptPayload, resolvePayloadData } from "../../../helper/encryptPayload";
import UIDialog from "../../elements/Dialog";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import ProvisionalApproval from "../ModalInsideModule/ProvisionalApproval";
import Workflow from "../ModalInsideModule/Workflow";

const TAB_COUNT = 6;
const ALLOTMENT_MENU_ID = 660;

const formatDate = (value) => {
  if (!value) return "-";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : parsed.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

function ReadOnlyAllotment({
  data,
  isLoading = false,
  isError = false,
  errorMessage = "",
}) {
  if (isLoading) {
    return (
      <Box sx={{ minHeight: "56vh", display: "grid", placeItems: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {errorMessage || "Unable to load allotment details."}
      </Alert>
    );
  }

  if (!Array.isArray(data) || data.length === 0) {
    return <Alert severity="info">No allotment details are available.</Alert>;
  }

  return (
    <Box sx={{ minHeight: "56vh" }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
        Allotment Details
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Approved allotment information is read-only at this stage.
      </Typography>
      <Box sx={{ display: "grid", gap: 2 }}>
        {data.map((allotment, allotmentIndex) => {
          const plots = Array.isArray(allotment.plots)
            ? allotment.plots
                .map((plot) => plot.plotNo || plot.name)
                .filter(Boolean)
                .join(", ")
            : allotment.plotNumbers || "-";
          const fields = [
            ["Phase", allotment.phaseName || allotment.phase?.name],
            ["Sector", allotment.sectorName || allotment.sector?.name],
            ["Plot(s)", plots],
            ["Area (m²)", allotment.area],
            ["Purpose", allotment.purpose],
            ["Constructed", allotment.isConstructed ? "Yes" : "No"],
            ["Lease From", formatDate(allotment.leaseFrom)],
            ["Lease To", formatDate(allotment.leaseTo)],
          ];

          return (
            <Box
              key={allotment.allotmentId || allotmentIndex}
              sx={{ border: "1px solid #DDE3EC", borderRadius: 2, p: { xs: 1.5, md: 2 } }}
            >
              {data.length > 1 && (
                <Typography sx={{ fontWeight: 700, mb: 1.5 }}>
                  Allotment {allotmentIndex + 1}
                </Typography>
              )}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                  gap: 1.5,
                }}
              >
                {fields.map(([label, value]) => (
                  <Box key={label} sx={{ bgcolor: "#F8FAFC", borderRadius: 1.5, p: 1.75 }}>
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography sx={{ fontWeight: 600, mt: 0.5, overflowWrap: "anywhere" }}>
                      {value === null || value === undefined || value === "" ? "-" : String(value)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

ReadOnlyAllotment.propTypes = {
  data: PropTypes.array,
  isLoading: PropTypes.bool,
  isError: PropTypes.bool,
  errorMessage: PropTypes.string,
};

export default function ProvisionalApprovalDialog({
  open,
  setOpen,
  subtitle,
  date,
  formId,
  applicationNumber,
  canTakeAction = false,
  refetch = () => {},
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState(0);
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const [decision, setDecision] = useState({ isValid: false });
  const [letterBody, setLetterBody] = useState("");

  const { data, isFetching, isError } = useQuery({
    queryKey: ["investment-proposal-review", { applicationId: formId }],
    queryFn: getApplicationReview,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const reviewData = useMemo(
    () => (data ? resolvePayloadData(data.data) : null),
    [data],
  );

  const {
    data: letterResponse,
    isFetching: isLetterLoading,
    isError: isLetterError,
  } = useQuery({
    queryKey: ["provisional-approval-letter", { applicationId: formId }],
    queryFn: getProvisionalApprovalLetter,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const letter = useMemo(
    () => (letterResponse ? resolvePayloadData(letterResponse.data) : null),
    [letterResponse],
  );

  const {
    data: allotmentsResponse,
    isFetching: isAllotmentsLoading,
    isError: isAllotmentsError,
    error: allotmentsError,
  } = useQuery({
    queryKey: [
      "application-allotments",
      { applicationId: formId, menuId: ALLOTMENT_MENU_ID },
    ],
    queryFn: getApplicationAllotments,
    enabled: open && tab === 3 && formId != null,
    retry: 1,
    refetchOnWindowFocus: false,
  });
  const allotments = useMemo(() => {
    const payload = allotmentsResponse
      ? resolvePayloadData(allotmentsResponse.data)
      : [];
    if (Array.isArray(payload)) return payload;
    return payload?.items || payload?.allotments || [];
  }, [allotmentsResponse]);

  useEffect(() => {
    setLetterBody(letter?.body || letter?.letterBody || "");
  }, [formId, letter?.body, letter?.letterBody]);

  const effectiveCanTakeAction =
    letter?.canForward ??
    letter?.canTakeAction ??
    reviewData?.canTakeAction ??
    reviewData?.currentTask?.canTakeAction ??
    canTakeAction;
  const { mutateAsync: forwardApproval, isPending: isSubmitting } = useMutation({
    mutationFn: forwardProvisionalApproval,
  });

  const handleNext = async () => {
    if (tab < TAB_COUNT - 1) {
      setTab((current) => current + 1);
      return;
    }
    if (!decision.isValid) {
      notifications.show("Status, remarks and required officer are mandatory.", {
        severity: "error",
      });
      return;
    }
    try {
      const normalizedStatus = {
        approve: "Approved",
        approved: "Approved",
        reject: "Returned",
        rejected: "Returned",
        return: "Returned",
        returned: "Returned",
        clarification: "Clarification",
      }[String(decision.status).toLowerCase()] || decision.status;
      const response = await forwardApproval({
        applicationId: formId,
        status: normalizedStatus,
        remarks: decision.remarks,
        ...(String(normalizedStatus).toLowerCase() === "clarification" &&
        decision.targetWorkflowDetailId != null
          ? { targetWorkflowDetailId: decision.targetWorkflowDetailId }
          : {}),
        ...(letter?.canEdit === true && letterBody ? { body: letterBody } : {}),
      });
      const payload = decryptPayload(response?.data);
      if (String(payload?.statusCode) !== "200") {
        throw new Error(payload?.message || "Unable to forward provisional approval.");
      }
      notifications.show(
        payload?.message || "Provisional approval forwarded successfully.",
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["dashboard-menu-applications"] }),
        queryClient.invalidateQueries({ queryKey: ["provisional-approval-letter"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-review"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-history"] }),
      ]);
      setOpen(false);
      await refetch();
    } catch (error) {
      const payload = decryptPayload(error?.response?.data);
      notifications.show(
        payload?.message || error?.message || "Unable to forward provisional approval.",
        { severity: "error" },
      );
    }
  };

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={`${applicationNumber || ""}${subtitle ? ` | ${subtitle}` : ""}`}
      date={formatDate(date)}
      dialogTitle="Provisional Approval"
      hideOverflow={hideScrollbar}
      actions={
        <div className="contact-section">
          <Button variant="outlined" className="cancel-button" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          {effectiveCanTakeAction && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handleNext}
              disabled={isSubmitting || (tab === TAB_COUNT - 1 && !decision.isValid)}
            >
              {tab < TAB_COUNT - 1 ? "Next" : isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          )}
        </div>
      }
      PaperProps={{ style: { maxHeight: "90vh", overflow: "hidden" } }}
    >
      <Col lg={12}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", position: "sticky", top: 0, bgcolor: "background.paper", zIndex: 10 }}>
          <Tabs value={tab} onChange={(_event, nextTab) => setTab(nextTab)} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>
            <Tab label="Application Info" />
            <Tab label="Document" />
            <Tab label="Initial Scrutiny" />
            <Tab label="Allotment" />
            <Tab label="Provisional Approval" />
            <Tab label="Workflow" />
          </Tabs>
        </Box>

        {isFetching && (
          <Box sx={{ minHeight: 360, display: "grid", placeItems: "center" }}>
            <CircularProgress />
          </Box>
        )}
        {isError && <Alert severity="error">Unable to load application details.</Alert>}
        {!isFetching && !isError && (
          <>
            {tab === 0 && (
              <Box sx={{ p: 3 }}>
                <ApplicationInfo onToggleScrollbar={setHideScrollbar} reviewData={reviewData} />
              </Box>
            )}
            {tab === 1 && <Box sx={{ p: 3 }}><Document applicationId={formId} /></Box>}
            {tab === 2 && <Box sx={{ p: 3 }}><InitialScrutiny applicationId={formId} readOnly /></Box>}
            {tab === 3 && (
              <Box sx={{ p: { xs: 2, md: 3 } }}>
                <ReadOnlyAllotment
                  data={allotments}
                  isLoading={isAllotmentsLoading}
                  isError={isAllotmentsError}
                  errorMessage={
                    allotmentsError?.response?.data?.message ||
                    allotmentsError?.message ||
                    ""
                  }
                />
              </Box>
            )}
            {tab === 4 && (
              <Box>
                <ProvisionalApproval
                  applicationId={formId}
                  letter={letter}
                  isLoading={isLetterLoading}
                  isError={isLetterError}
                  readOnly={!effectiveCanTakeAction}
                  value={letterBody}
                  onChange={setLetterBody}
                />
              </Box>
            )}
            {tab === 5 && (
              <Box sx={{ p: 3 }}>
                <Workflow
                  readOnly={!effectiveCanTakeAction}
                  applicationId={formId}
                  showAllocation={false}
                  showNoteSheet
                  showNoteSheetItems
                  showScrutinyDecision={effectiveCanTakeAction}
                  onDecisionChange={setDecision}
                />
              </Box>
            )}
          </>
        )}
      </Col>
    </UIDialog>
  );
}

ProvisionalApprovalDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationNumber: PropTypes.string,
  canTakeAction: PropTypes.bool,
};
