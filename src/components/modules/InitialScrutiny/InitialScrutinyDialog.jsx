import { Box, Button, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { Col } from "reactstrap";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import UIDialog from "../../elements/Dialog/index";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import Workflow from "../ModalInsideModule/Workflow";
import {
  getApplicationReview,
  submitInvestmentProposalAction,
  submitInitialScrutiny,
} from "../../../api/dashboard/investmentWorkflow";
import { decryptPayload } from "../../../helper/encryptPayload";

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

function CustomTabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box
          sx={{
            p: index === 2 ? "24px !important" : 3,
            pb: index === 2 ? "12px !important" : 3,
          }}
        >
          {children}
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

export default function InitialScrutinyDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  workflowTaskId,
  canTakeAction = false,
  onScrutinySubmit,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const scrutinyRef = React.useRef(null);
  const [isScrutinySubmitting, setIsScrutinySubmitting] = useState(false);
  const [scrutinyState, setScrutinyState] = useState({
    allMandatoryPassed: true,
    canSubmitShortcoming: false,
    canSubmit: false,
    payload: null,
  });
  const [workflowDecision, setWorkflowDecision] = useState({
    status: "",
    remarks: "",
    targetWorkflowDetailId: null,
    isValid: false,
  });

  const { data: reviewResponse } = useQuery({
    queryKey: ["investment-proposal-review", { applicationId: formId }],
    queryFn: getApplicationReview,
    enabled: open && formId !== null && formId !== undefined,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const reviewData = React.useMemo(() => {
    if (!reviewResponse) return null;
    const resolvedResponse = decryptPayload(reviewResponse.data);
    return resolvedResponse?.data ?? resolvedResponse ?? null;
  }, [reviewResponse]);

  const resolvedWorkflowTaskId =
    reviewData?.documentWorkflowDetailId ??
    reviewData?.workflowTaskId ??
    reviewData?.currentWorkflowTaskId ??
    reviewData?.workflowTask?.id ??
    reviewData?.currentTask?.documentWorkflowDetailId ??
    reviewData?.currentTask?.id ??
    workflowTaskId;
  const effectiveCanTakeAction =
    reviewData?.canTakeAction ??
    reviewData?.currentTask?.canTakeAction ??
    canTakeAction;

  const { mutateAsync: submitScrutiny } = useMutation({
    mutationFn: submitInitialScrutiny,
  });
  const { mutateAsync: submitAction } = useMutation({
    mutationFn: submitInvestmentProposalAction,
  });
  const idempotencyRef = React.useRef({ signature: "", key: "" });

  const [value, setValue] = React.useState(0);

  const handleChange1 = (event, newValue) => {
    setValue(newValue);
  };

  const createIdempotencyKey = () => {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  };

  const getIdempotencyKey = (payload) => {
    const signature = JSON.stringify(payload);
    if (idempotencyRef.current.signature !== signature) {
      idempotencyRef.current = {
        signature,
        key: createIdempotencyKey(),
      };
    }
    return idempotencyRef.current.key;
  };

  const handleScrutinySubmit = async ({ useWorkflowDecision = false } = {}) => {
    let formPayload = scrutinyState.payload;
    if (!useWorkflowDecision) {
      if (!scrutinyRef.current?.validate()) {
        setValue(2);
        return false;
      }
      formPayload = scrutinyRef.current.getPayload();
    }

    if (!formPayload || !scrutinyState.canSubmit) {
      setValue(2);
      notifications.show("Please complete the initial scrutiny fields.", {
        severity: "error",
      });
      return false;
    }

    if (useWorkflowDecision && !workflowDecision.isValid) {
      setValue(3);
      notifications.show(
        workflowDecision.status === "Clarification"
          ? "Please select a previous stage/officer."
          : "Please select status and enter remarks.",
        { severity: "error" },
      );
      return false;
    }

    if (resolvedWorkflowTaskId === null || resolvedWorkflowTaskId === undefined) {
      notifications.show("Workflow task ID is not available.", {
        severity: "error",
      });
      return false;
    }

    setIsScrutinySubmitting(true);
    try {
      const currentTaskId = Number(resolvedWorkflowTaskId);
      const requestPayload = useWorkflowDecision
        ? {
            applicationId: formId,
            workflowTaskId: currentTaskId,
            status: workflowDecision.status,
            remarks: workflowDecision.remarks,
            ...(workflowDecision.status === "Approve"
              ? {
                  initialScrutinyDate: formPayload.scrutinyDate,
                  initialScrutinyRemarks: formPayload.scrutinyRemarks,
                  checklistItems: formPayload.checklistItems,
                }
              : {}),
            ...(workflowDecision.status !== "Reject" &&
            workflowDecision.targetWorkflowDetailId != null
              ? {
                  targetWorkflowDetailId:
                    workflowDecision.targetWorkflowDetailId,
                }
              : {}),
          }
        : {
            applicationId: formId,
            workflowTaskId: currentTaskId,
            initialScrutinyDate: formPayload.scrutinyDate,
            initialScrutinyRemarks: formPayload.scrutinyRemarks,
            remarks: formPayload.scrutinyRemarks,
            action: scrutinyState.allMandatoryPassed
              ? "ForwardToDM"
              : "ShortcomingCorrespondence",
            checklistItems: formPayload.checklistItems,
            ...(formPayload.letterBody
              ? { letterBody: formPayload.letterBody }
              : {}),
          };
      requestPayload.idempotencyKey = getIdempotencyKey(requestPayload);

      const response = onScrutinySubmit
        ? await onScrutinySubmit(requestPayload)
        : useWorkflowDecision
          ? await submitAction(requestPayload)
          : await submitScrutiny(requestPayload);

      if (response === false) return false;

      const responsePayload = decryptPayload(response?.data);
      if (response?.data && String(responsePayload?.statusCode) !== "200") {
        throw new Error(
          responsePayload?.message || "Unable to submit initial scrutiny.",
        );
      }

      const result = responsePayload?.data;
      const resultLabel = [result?.action, result?.status]
        .filter(Boolean)
        .join(" - ");
      notifications.show(
        [
          responsePayload?.message || "Initial scrutiny submitted successfully.",
          resultLabel ? `Result: ${resultLabel}` : "",
        ]
          .filter(Boolean)
          .join(" "),
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-shortcoming-history"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-documents"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["dashboard-menu-applications"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-review"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-history"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-note-sheet"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-next-step-officers"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-previous-step-officers"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["investment-proposal-tracking"],
        }),
      ]);
      setOpen(false);
      await refetch();
      return true;
    } catch (error) {
      const errorPayload = decryptPayload(error?.response?.data);
      if (error?.response?.status === 409) {
        await Promise.all([
          queryClient.invalidateQueries({
            queryKey: ["investment-proposal-review", { applicationId: formId }],
          }),
          queryClient.invalidateQueries({
            queryKey: ["dashboard-menu-applications"],
          }),
          queryClient.invalidateQueries({
            queryKey: ["investment-proposal-next-step-officers"],
          }),
          queryClient.invalidateQueries({
            queryKey: ["investment-proposal-previous-step-officers"],
          }),
        ]);
      }
      notifications.show(
        errorPayload?.message ||
          error?.message ||
          "Unable to submit initial scrutiny.",
        { severity: "error" },
      );
      return false;
    } finally {
      setIsScrutinySubmitting(false);
    }
  };

  const handleNext = async () => {
    if (value < 2) {
      setValue(value + 1);
      return;
    }

    if (value === 2) {
      if (scrutinyState.allMandatoryPassed) {
        if (!scrutinyRef.current?.validate()) return;
        setValue(3);
        return;
      }

      await handleScrutinySubmit();
      return;
    }

    if (value < 3) {
      setValue(value + 1);
      return;
    }
    await handleScrutinySubmit({ useWorkflowDecision: true });
  };

  const primaryButtonLabel = (() => {
    if (isScrutinySubmitting) return "Submitting...";
    if (value === 2 && !scrutinyState.allMandatoryPassed) return "Submit";
    if (value < 3) return "Next";
    return "Submit";
  })();

  const primaryButtonDisabled =
    isScrutinySubmitting ||
    (value === 3 && !workflowDecision.isValid) ||
    (value === 2 &&
      !scrutinyState.allMandatoryPassed &&
      !scrutinyState.canSubmitShortcoming);

  const formattedDate = React.useMemo(() => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, [date]);

  return (
    <UIDialog
      isopen={open}
      maxWidth={"lg"}
      onClose={() => setOpen(false)}
      subtitle={subtitle}
      date={formattedDate}
      dialogTitle={"New Application"}
      actions={
        <div className="contact-section">
          <Button
            variant="outlined"
            className="cancel-button"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          {effectiveCanTakeAction && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handleNext}
              disabled={primaryButtonDisabled}
            >
              {primaryButtonLabel}
            </Button>
          )}
        </div>
      }
      PaperProps={{
        style: {
          maxHeight: "90vh",
          overflow: "hidden",
        },
      }}
      hideOverflow={hideScrollbar}
    >
      <Col lg={12}>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            position: "sticky",
            top: 0,
            backgroundColor: "background.paper",
            zIndex: 1000,
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange1}
            aria-label="basic tabs example"
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab className="tabs" label="Application Info" {...a11yProps(0)} />
            <Tab className="tabs" label="Document" {...a11yProps(1)} />
            <Tab className="tabs" label="Initial Scrutiny" {...a11yProps(2)} />
            <Tab className="tabs" label="Workflow" {...a11yProps(3)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <ApplicationInfo
            onToggleScrollbar={setHideScrollbar}
            reviewData={reviewData}
          />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <Document applicationId={formId} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
          <InitialScrutiny
            ref={scrutinyRef}
            applicationId={formId}
            readOnly={!effectiveCanTakeAction}
            onStateChange={setScrutinyState}
          />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={3}>
          <Workflow
            applicationId={formId}
            showAllocation={false}
            readOnly={!effectiveCanTakeAction}
            showScrutinyDecision={effectiveCanTakeAction}
            onDecisionChange={setWorkflowDecision}
          />
        </CustomTabPanel>
      </Col>
    </UIDialog>
  );
}

InitialScrutinyDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  workflowTaskId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  canTakeAction: PropTypes.bool,
  onScrutinySubmit: PropTypes.func,
};
