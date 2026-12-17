import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Tab,
  Tabs,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { Col } from "reactstrap";
import { getFinalApprovalLetter } from "../../../api/dashboard/finalApprovalLetter";
import { getLicenseAgreement } from "../../../api/dashboard/licenseAgreement";
import {
  getApplicationReview,
  getProvisionalApprovalLetter,
  submitInvestmentProposalAction,
} from "../../../api/dashboard/investmentWorkflow";
import {
  decryptPayload,
  resolvePayloadData,
} from "../../../helper/encryptPayload";
import UIDialog from "../../elements/Dialog";
import FinalApprovalLetterEditor from "../FinalApprovalLetter/FinalApprovalLetterEditor";
import ReadOnlyAllotment from "../FinalApprovalLetter/ReadOnlyAllotment";
import ReadOnlyPayment from "../FinalApprovalLetter/ReadOnlyPayment";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import ProvisionalApproval from "../ModalInsideModule/ProvisionalApproval";
import Workflow from "../ModalInsideModule/Workflow";
import LicenseAgreementPanel from "./LicenseAgreementPanel";
import "./index.css";

const TAB_COUNT = 9;
const LICENSE_ACTION_STATUSES = ["Approve"];
const LICENSE_ACTION_TARGETS = [];

const formatDate = (value) => {
  if (!value) return "";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : parsed.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

export default function LicenseAgreementDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  workflowTaskId,
  applicationNumber,
  canTakeAction = false,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState(0);
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const [decision, setDecision] = useState({ isValid: false });

  const {
    data: reviewResponse,
    isFetching: isReviewLoading,
    isError: isReviewError,
  } = useQuery({
    queryKey: ["investment-proposal-review", { applicationId: formId }],
    queryFn: getApplicationReview,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const reviewData = useMemo(
    () =>
      reviewResponse ? resolvePayloadData(reviewResponse.data) : null,
    [reviewResponse],
  );

  const {
    data: licenseResponse,
    isFetching: isLicenseLoading,
    isError: isLicenseError,
    error: licenseError,
    refetch: refetchAgreement,
  } = useQuery({
    queryKey: ["license-agreement", { applicationId: formId }],
    queryFn: getLicenseAgreement,
    enabled: open && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const licenseData = useMemo(
    () =>
      licenseResponse ? resolvePayloadData(licenseResponse.data) : null,
    [licenseResponse],
  );

  const {
    data: provisionalResponse,
    isFetching: isProvisionalLoading,
    isError: isProvisionalError,
  } = useQuery({
    queryKey: ["provisional-approval-letter", { applicationId: formId }],
    queryFn: getProvisionalApprovalLetter,
    enabled: open && tab === 4 && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const provisionalLetter = useMemo(
    () =>
      provisionalResponse
        ? resolvePayloadData(provisionalResponse.data)
        : null,
    [provisionalResponse],
  );

  const {
    data: finalLetterResponse,
    isFetching: isFinalLetterLoading,
    isError: isFinalLetterError,
  } = useQuery({
    queryKey: ["final-approval-letter", { applicationId: formId }],
    queryFn: getFinalApprovalLetter,
    enabled: open && tab === 6 && formId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });
  const finalLetter = useMemo(
    () =>
      finalLetterResponse
        ? resolvePayloadData(finalLetterResponse.data)
        : null,
    [finalLetterResponse],
  );

  useEffect(() => {
    if (tab !== 0) setHideScrollbar(false);
  }, [tab]);

  const currentWorkflowTaskId =
    reviewData?.documentWorkflowDetailId ??
    reviewData?.workflowTaskId ??
    reviewData?.currentWorkflowTaskId ??
    reviewData?.currentTask?.documentWorkflowDetailId ??
    reviewData?.currentTask?.id ??
    workflowTaskId;
  const effectiveCanTakeAction = licenseData
    ? Boolean(
        licenseData.atLicenseAgreementStage !== false && licenseData.canEdit,
      )
    : !isLicenseError &&
      Boolean(
        reviewData?.canTakeAction ??
          reviewData?.currentTask?.canTakeAction ??
          canTakeAction,
      );

  const { mutateAsync: submitAction, isPending: isSubmitting } = useMutation({
    mutationFn: submitInvestmentProposalAction,
  });

  const handleSubmit = async () => {
    if (!decision.isValid) {
      notifications.show("Status and remarks are mandatory.", {
        severity: "error",
      });
      return;
    }
    if (currentWorkflowTaskId == null) {
      notifications.show("Current workflow task is not available.", {
        severity: "error",
      });
      return;
    }

    try {
      const response = await submitAction({
        applicationId: formId,
        workflowTaskId: Number(currentWorkflowTaskId),
        status: decision.status,
        remarks: decision.remarks,
      });
      const payload = decryptPayload(response?.data);
      if (String(payload?.statusCode) !== "200") {
        throw new Error(payload?.message || "Unable to approve the license agreement.");
      }
      notifications.show(
        payload?.message || "License Agreement step approved successfully.",
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["dashboard-menu-applications"] }),
        queryClient.invalidateQueries({ queryKey: ["license-agreement"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-review"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-history"] }),
        queryClient.invalidateQueries({ queryKey: ["investment-proposal-note-sheet"] }),
      ]);
      setOpen(false);
      await refetch();
    } catch (error) {
      const payload = decryptPayload(error?.response?.data);
      if (error?.response?.status === 409) {
        await refetchAgreement();
        await queryClient.invalidateQueries({
          queryKey: ["dashboard-menu-applications"],
        });
      }
      notifications.show(
        payload?.message ||
          error?.message ||
          "Unable to approve the License Agreement step.",
        { severity: "error" },
      );
    }
  };

  const handlePrimaryAction = () => {
    if (tab < TAB_COUNT - 1) {
      setTab((current) => current + 1);
      return;
    }
    handleSubmit();
  };

  const headerSubtitle = [applicationNumber, subtitle]
    .filter(Boolean)
    .join(" | ");
  const licenseErrorPayload = licenseError
    ? decryptPayload(licenseError?.response?.data)
    : null;

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={headerSubtitle}
      date={formatDate(date)}
      dialogTitle="License Agreement"
      hideOverflow={hideScrollbar}
      loading={isSubmitting}
      PaperProps={{ className: "license-agreement-dialog__paper" }}
      actions={
        <div className="contact-section">
          <Button
            variant="outlined"
            className="cancel-button"
            onClick={() => setOpen(false)}
          >
            Close
          </Button>
          {(tab < TAB_COUNT - 1 || effectiveCanTakeAction) && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handlePrimaryAction}
              disabled={
                isSubmitting ||
                (tab === TAB_COUNT - 1 && !decision.isValid)
              }
            >
              {tab < TAB_COUNT - 1
                ? "Next"
                : isSubmitting
                  ? "Submitting..."
                  : "Submit"}
            </Button>
          )}
        </div>
      }
    >
      <Col lg={12}>
        <Box className="license-agreement-dialog__tabs">
          <Tabs
            value={tab}
            onChange={(_event, nextTab) => setTab(nextTab)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab label="Application Info" />
            <Tab label="Documents" />
            <Tab label="Initial Scrutiny" />
            <Tab label="Allotment" />
            <Tab label="Provisional Approval" />
            <Tab label="Payment" />
            <Tab label="Final Approval Letter" />
            <Tab label="License Agreement" />
            <Tab label="Workflow" />
          </Tabs>
        </Box>

        {isReviewLoading && tab < 3 ? (
          <Box className="license-agreement__loading">
            <CircularProgress />
          </Box>
        ) : isReviewError && tab < 3 ? (
          <Alert severity="error">Unable to load application details.</Alert>
        ) : (
          <>
            {tab === 0 && (
              <Box sx={{ p: 3 }}>
                <ApplicationInfo
                  onToggleScrollbar={setHideScrollbar}
                  reviewData={reviewData}
                />
              </Box>
            )}
            {tab === 1 && (
              <Box sx={{ p: 3 }}>
                <Document applicationId={formId} />
              </Box>
            )}
            {tab === 2 && (
              <Box sx={{ p: 3 }}>
                <InitialScrutiny applicationId={formId} readOnly />
              </Box>
            )}
          </>
        )}

        {tab === 3 && (
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <ReadOnlyAllotment applicationId={formId} enabled={tab === 3} />
          </Box>
        )}

        {tab === 4 && (
          <ProvisionalApproval
            applicationId={formId}
            letter={provisionalLetter}
            isLoading={isProvisionalLoading}
            isError={isProvisionalError}
            readOnly
            value={
              provisionalLetter?.body ||
              provisionalLetter?.letterBody ||
              ""
            }
          />
        )}

        {tab === 5 && (
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <ReadOnlyPayment
              applicationId={formId}
              applicationNumber={applicationNumber}
              enabled={tab === 5}
            />
          </Box>
        )}

        {tab === 6 && (
          <FinalApprovalLetterEditor
            applicationId={formId}
            letter={finalLetter}
            isLoading={isFinalLetterLoading}
            isError={isFinalLetterError}
            value={finalLetter?.body || finalLetter?.letterBody || ""}
          />
        )}

        {tab === 7 && (
          <LicenseAgreementPanel
            applicationId={formId}
            data={licenseData}
            isLoading={isLicenseLoading}
            isError={isLicenseError}
            errorMessage={
              licenseErrorPayload?.message || licenseError?.message || ""
            }
          />
        )}

        {tab === 8 && (
          <Box sx={{ p: 3 }}>
            {!licenseData?.agreement && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                Save the license agreement before approving this workflow step.
              </Alert>
            )}
            <Workflow
              applicationId={formId}
              showAllocation={false}
              showNoteSheet
              showNoteSheetItems
              showScrutinyDecision={effectiveCanTakeAction}
              decisionStatuses={LICENSE_ACTION_STATUSES}
              decisionTargets={LICENSE_ACTION_TARGETS}
              readOnly={!effectiveCanTakeAction}
              onDecisionChange={setDecision}
            />
          </Box>
        )}
      </Col>
    </UIDialog>
  );
}

LicenseAgreementDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  workflowTaskId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationNumber: PropTypes.string,
  canTakeAction: PropTypes.bool,
};
