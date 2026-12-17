import { yupResolver } from "@hookform/resolvers/yup";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
} from "react";
import PropTypes from "prop-types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { useTheme } from "../../../../context/theme";
import { NewIcon } from "../../../elements/businessLogicComponet";
import NoteSheet from "../../../elements/NoteSheet";
import Timeline from "../../../elements/TimeLine";
import "./index.css";
import { paragraphSchema } from "./schema";
import { getNextStepOfficers } from "../../../../api/lov/services";
import {
  getInvestmentProposalActionStatuses,
  getInvestmentProposalNextStepOfficers,
  getInvestmentProposalPreviousStepOfficers,
} from "../../../../api/dashboard/investmentWorkflow";
import {
  allocateInitialScrutiny,
  getInvestmentProposalHistory,
  getInvestmentProposalNoteSheet,
} from "../../../../api/dashboard/investmentPromotion";
import {
  decryptPayload,
  resolvePayloadData,
} from "../../../../helper/encryptPayload";

const Workflow = forwardRef(function Workflow(
  {
    readOnly = false,
    applicationId = null,
    allocationProposalId = null,
    showAllocation = true,
    showNoteSheet = true,
    showNoteSheetItems = true,
    showScrutinyDecision = false,
    decisionStatuses,
    decisionTargets,
    onDecisionChange,
    onSubmittingChange,
  },
  ref
) {
  const theme = useTheme();
  const notifications = useNotifications();
  const themeMode = theme.themeMode;
  const workflowApplicationId = applicationId ?? allocationProposalId;
  const officerProposalId = allocationProposalId;
  const hasProvidedDecisionStatuses = Array.isArray(decisionStatuses);
  const hasProvidedDecisionTargets = Array.isArray(decisionTargets);

  const { data: allocationResponse, isFetching: isAllocationLoading } =
    useQuery({
      queryKey: [
        "next-step-officers",
        { proposalId: officerProposalId },
      ],
      queryFn: getNextStepOfficers,
      enabled:
        officerProposalId !== null && officerProposalId !== undefined,
      refetchOnWindowFocus: false,
    });

  const actionDecisionEnabled = showScrutinyDecision && !readOnly;
  const { data: statusResponse, isFetching: isStatusLoading } = useQuery({
    queryKey: ["investment-proposal-action-statuses"],
    queryFn: getInvestmentProposalActionStatuses,
    enabled: actionDecisionEnabled && !hasProvidedDecisionStatuses,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  const { data: nextOfficersResponse, isFetching: isNextOfficersLoading } =
    useQuery({
      queryKey: ["investment-proposal-next-step-officers", { applicationId }],
      queryFn: getInvestmentProposalNextStepOfficers,
      enabled:
        actionDecisionEnabled &&
        !hasProvidedDecisionTargets &&
        applicationId != null,
      refetchOnWindowFocus: false,
    });
  const { data: previousOfficersResponse, isFetching: isPreviousOfficersLoading } =
    useQuery({
      queryKey: ["investment-proposal-previous-step-officers", { applicationId }],
      queryFn: getInvestmentProposalPreviousStepOfficers,
      enabled:
        actionDecisionEnabled &&
        !hasProvidedDecisionTargets &&
        applicationId != null,
      refetchOnWindowFocus: false,
    });

  const {
    data: historyResponse,
    isFetching: isHistoryLoading,
    isError: isHistoryError,
  } = useQuery({
    queryKey: [
      "investment-proposal-history",
      { applicationId: workflowApplicationId },
    ],
    queryFn: getInvestmentProposalHistory,
    enabled:
      workflowApplicationId !== null && workflowApplicationId !== undefined,
    refetchOnWindowFocus: false,
  });

  const {
    data: noteSheetResponse,
    isFetching: isNoteSheetLoading,
    isError: isNoteSheetError,
  } = useQuery({
    queryKey: [
      "investment-proposal-note-sheet",
      { applicationId: workflowApplicationId },
    ],
    queryFn: getInvestmentProposalNoteSheet,
    enabled:
      showNoteSheet &&
      showNoteSheetItems &&
      workflowApplicationId !== null &&
      workflowApplicationId !== undefined,
    refetchOnWindowFocus: false,
  });

  const allocationData = useMemo(
    () =>
      allocationResponse
      ? resolvePayloadData(allocationResponse.data)
        : null,
    [allocationResponse]
  );

  const allocationUsers = useMemo(
    () =>
      Array.isArray(allocationData?.officers)
        ? allocationData.officers
        : [],
    [allocationData]
  );

  const actionStatuses = useMemo(() => {
    if (hasProvidedDecisionStatuses) {
      return decisionStatuses.map((status) => {
        if (typeof status === "string") {
          return { id: status, name: status };
        }
        const id =
          status?.id ??
          status?.status ??
          status?.code ??
          status?.value ??
          status?.name ??
          "";
        return {
          ...status,
          id,
          name: status?.label ?? status?.name ?? status?.status ?? String(id),
        };
      });
    }
    const data = statusResponse ? resolvePayloadData(statusResponse.data) : [];
    return Array.isArray(data) ? data : [];
  }, [decisionStatuses, hasProvidedDecisionStatuses, statusResponse]);
  const nextOfficerData = useMemo(
    () => nextOfficersResponse ? resolvePayloadData(nextOfficersResponse.data) : null,
    [nextOfficersResponse],
  );
  const previousOfficerData = useMemo(
    () => previousOfficersResponse
      ? resolvePayloadData(previousOfficersResponse.data)
      : null,
    [previousOfficersResponse],
  );
  const nextOfficers = useMemo(
    () => Array.isArray(nextOfficerData?.officers) ? nextOfficerData.officers : [],
    [nextOfficerData],
  );
  const previousOfficers = useMemo(
    () => {
      if (hasProvidedDecisionTargets) return decisionTargets;
      return Array.isArray(previousOfficerData?.officers)
        ? previousOfficerData.officers
        : [];
    },
    [decisionTargets, hasProvidedDecisionTargets, previousOfficerData],
  );

  const timelineList = useMemo(() => {
    const historyData = historyResponse
      ? resolvePayloadData(historyResponse.data)
      : [];

    if (!Array.isArray(historyData)) return [];

    const formatLabel = (value = "") =>
      String(value)
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .trim();

    const formatHistoryDate = (value) => {
      if (!value) return "";
      const parsedDate = new Date(value);
      if (Number.isNaN(parsedDate.getTime())) return value;

      const datePart = parsedDate.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "2-digit",
      });
      const timePart = parsedDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

      return `${datePart} ${timePart}`;
    };

    return historyData.map((item, index) => ({
      key: `${item.id ?? "pending"}-${item.documentWorkflowDetailId}-${index}`,
      date: formatHistoryDate(item.actionDate),
      name:
        item.actorUserName ||
        item.targetUserName ||
        "System",
      role: formatLabel(item.fromStage || item.toStage || item.actionName),
      message: item.remarks || item.actionName || "Workflow updated.",
      status: item.isPending
        ? "Pending"
        : formatLabel(item.statusAfter || item.actionName),
    }));
  }, [historyResponse]);

  const noteSheetList = useMemo(() => {
    const notes = noteSheetResponse
      ? resolvePayloadData(noteSheetResponse.data)
      : [];

    if (!Array.isArray(notes)) return [];

    return notes.map((item, index) => {
      const actionDate = item.actionDate ? new Date(item.actionDate) : null;
      const hasValidDate = actionDate && !Number.isNaN(actionDate.getTime());
      const recipient = [item.recipientName, item.recipientDesignation]
        .filter(Boolean)
        .join(" - ");

      return {
        key:
          item.historyId ??
          `${item.documentWorkflowDetailId ?? "note"}-${index}`,
        ParaTitle:
          item.actionName || item.recipientStage || `Note ${index + 1}`,
        MessageTo: [
          item.actionUserName ? `From: ${item.actionUserName}` : "",
          recipient ? `To: ${recipient}` : "",
        ]
          .filter(Boolean)
          .join("  •  "),
        date: hasValidDate
          ? actionDate.toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })
          : item.actionDate || "",
        time: hasValidDate
          ? actionDate.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          : "",
        description: item.remarks || item.actionName || "--",
      };
    });
  }, [noteSheetResponse]);

  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(paragraphSchema),
    mode: "onChange",
    defaultValues: {
      paragraph: "",
      approvalAuthority: allocationProposalId !== null ? "" : "dm",
      scrutinyStatus: "",
      clarificationUserId: "",
    },
  });

  const scrutinyStatus = useWatch({ control, name: "scrutinyStatus" });
  const clarificationUserId = useWatch({
    control,
    name: "clarificationUserId",
  });
  const workflowRemarks = useWatch({ control, name: "paragraph" });

  useEffect(() => {
    setValue("clarificationUserId", "", { shouldValidate: true });
  }, [scrutinyStatus, setValue]);

  useEffect(() => {
    if (!showScrutinyDecision || scrutinyStatus !== "Approve") return;
    if (nextOfficers.length === 1) {
      setValue(
        "clarificationUserId",
        String(nextOfficers[0].workflowDetailId),
        { shouldValidate: true },
      );
    }
  }, [nextOfficers, scrutinyStatus, setValue, showScrutinyDecision]);

  useEffect(() => {
    if (!showScrutinyDecision) return;

    const requiresUser =
      scrutinyStatus === "Clarification" ||
      (scrutinyStatus === "Approve" &&
        (nextOfficerData?.selectionRequired === true || nextOfficers.length > 1));
    const selectedTarget = clarificationUserId
      ? Number(clarificationUserId)
      : null;
    onDecisionChange?.({
      status: scrutinyStatus || "",
      remarks: workflowRemarks?.trim?.() || "",
      targetWorkflowDetailId:
        scrutinyStatus === "Reject" ? null : selectedTarget,
      isValid: Boolean(
        scrutinyStatus &&
          workflowRemarks?.trim?.() &&
          (!requiresUser || clarificationUserId),
      ),
    });
  }, [
    clarificationUserId,
    onDecisionChange,
    nextOfficerData?.selectionRequired,
    nextOfficers.length,
    scrutinyStatus,
    showScrutinyDecision,
    workflowRemarks,
  ]);

  const { mutateAsync: submitAllocation, isPending: isSubmitting } =
    useMutation({
      mutationFn: allocateInitialScrutiny,
    });

  useEffect(() => {
    onSubmittingChange?.(isSubmitting);
  }, [isSubmitting, onSubmittingChange]);

  useEffect(() => {
    if (
      allocationData?.selectionRequired === false &&
      allocationUsers.length === 1
    ) {
      setValue("approvalAuthority", String(allocationUsers[0].userId), {
        shouldValidate: true,
      });
    }
  }, [allocationData?.selectionRequired, allocationUsers, setValue]);

  const submitWorkflow = useCallback(async () => {
    let submitted = false;

    await handleSubmit(async (values) => {
      try {
        const response = await submitAllocation({
          applicationId: allocationProposalId,
          userId: Number(values.approvalAuthority),
          remarks: values.paragraph.trim(),
        });
        const responsePayload = decryptPayload(response?.data);

        if (String(responsePayload?.statusCode) !== "200") {
          throw new Error(
            responsePayload?.message || "Unable to allocate application",
          );
        }

        notifications.show(
          responsePayload?.message ||
            "Application allocated for initial scrutiny successfully.",
          { severity: "success" },
        );
        submitted = true;
      } catch (error) {
        const errorPayload = decryptPayload(error?.response?.data);
        notifications.show(
          errorPayload?.message ||
            error?.message ||
            "Unable to allocate application",
          { severity: "error" },
        );
      }
    })();

    return submitted;
  }, [allocationProposalId, handleSubmit, notifications, submitAllocation]);

  useImperativeHandle(ref, () => ({ submit: submitWorkflow }), [submitWorkflow]);

  return (
    <Row className="px-3 workflow-layout">
      <Col
        lg={showNoteSheet ? 5 : 7}
        style={{ borderRight: "1px solid #ddd" }}
        className="py-3"
      >
        <span
          className={`${themeMode === "dark" ? "workflow-para-dark" : "workflow-para"}`}
        >
          Remarks <span className="workflow-required-mark">*</span>
        </span>
        <Col lg={12} className="mt-3 mb-3">
          <Controller
            name="paragraph"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                size="small"
                multiline
                rows={8}
                placeholder="Type remarks..."
                required
                error={!!errors.paragraph}
                helperText={errors.paragraph?.message}
                disabled={readOnly}
                sx={{ borderRadius: "8px" }}
              />
            )}
          />
        </Col>
        {showScrutinyDecision && (
          <>
            <FormControl
              className="workflow-allocation-field mb-3"
              fullWidth
              size="small"
              required
              disabled={readOnly}
            >
              <InputLabel id="scrutiny-status-label">Status</InputLabel>
              <Controller
                name="scrutinyStatus"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    labelId="scrutiny-status-label"
                    label="Status"
                    IconComponent={NewIcon}
                  >
                    {actionStatuses.map((status) => (
                      <MenuItem
                        key={status.id}
                        value={status.id}
                        disabled={
                          status.id === "Clarification" &&
                          !isPreviousOfficersLoading &&
                          previousOfficers.length === 0
                        }
                      >
                        {status.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {!isStatusLoading && actionStatuses.length === 0 && (
                <FormHelperText>No statuses available</FormHelperText>
              )}
            </FormControl>

            {(scrutinyStatus === "Clarification" ||
              (scrutinyStatus === "Approve" && nextOfficers.length > 0)) && (
              <FormControl
                className="workflow-allocation-field"
                fullWidth
                size="small"
                required
                disabled={
                  readOnly ||
                  isNextOfficersLoading ||
                  isPreviousOfficersLoading ||
                  (scrutinyStatus === "Approve" && nextOfficers.length === 1)
                }
              >
                <InputLabel id="clarification-user-label">
                  {scrutinyStatus === "Clarification"
                    ? "Return To"
                    : "Forward To"}
                </InputLabel>
                <Controller
                  name="clarificationUserId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      labelId="clarification-user-label"
                      label={
                        scrutinyStatus === "Clarification"
                          ? "Return To"
                          : "Forward To"
                      }
                      IconComponent={NewIcon}
                    >
                      {(scrutinyStatus === "Clarification"
                        ? previousOfficers
                        : nextOfficers
                      ).map((user) => (
                        <MenuItem
                          key={user.workflowDetailId}
                          value={String(user.workflowDetailId)}
                        >
                          {[
                            user.stage || user.stepName,
                            user.userName ||
                              user.name ||
                              user.assignedUserName,
                          ]
                            .filter(Boolean)
                            .join(" - ") ||
                            `Officer ${user.workflowDetailId}`}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                {!isNextOfficersLoading &&
                  !isPreviousOfficersLoading &&
                  (scrutinyStatus === "Clarification"
                    ? previousOfficers
                    : nextOfficers
                  ).length === 0 && (
                  <FormHelperText>No eligible officers available</FormHelperText>
                )}
              </FormControl>
            )}
          </>
        )}
        {showAllocation && (
          <>
            <Row style={{ display: "flex", alignItems: "flex-start" }}>
              <Col lg={12}>
                <FormControl
                  className="workflow-allocation-field"
                  fullWidth
                  size="medium"
                  error={!!errors.approvalAuthority}
                  required
                >
                  {allocationProposalId !== null && (
                    <InputLabel id="approval-label">Allocate</InputLabel>
                  )}
                  <Controller
                    name="approvalAuthority"
                    control={control}
                    render={({ field }) => (
                      <Select
                        {...field}
                        labelId="approval-label"
                        id="approvalAuthority"
                        label={
                          allocationProposalId !== null
                            ? "Allocate"
                            : undefined
                        }
                        size="small"
                        sx={{
                          borderRadius: "8px",
                          "& .MuiSelect-select": {
                            display: "flex",
                            alignItems: "center",
                            textAlign: "left",
                          },
                        }}
                        IconComponent={NewIcon}
                        disabled={readOnly || isAllocationLoading}
                      >
                        {allocationProposalId !== null
                          ? allocationUsers.map((user) => (
                              <MenuItem
                                key={user.userId}
                                value={String(user.userId)}
                              >
                                {user.userName}
                              </MenuItem>
                            ))
                          : [
                              <MenuItem key="dm" value="dm">
                                DM - Deputy Manager
                              </MenuItem>,
                              <MenuItem key="am" value="am">
                                AM - Assistant Manager
                              </MenuItem>,
                              <MenuItem key="manager" value="manager">
                                Manager
                              </MenuItem>,
                              <MenuItem key="gm" value="gm">
                                GM - General Manager
                              </MenuItem>,
                              <MenuItem key="director" value="director">
                                Director
                              </MenuItem>,
                            ]}
                      </Select>
                    )}
                  />
                  {errors.approvalAuthority && (
                    <FormHelperText>
                      {errors.approvalAuthority.message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Col>
            </Row>

            <Typography
              className="workflow-allocation-hint"
              variant="body2"
              color="text.secondary"
            >
              Select Respective Authority
            </Typography>
          </>
        )}
      </Col>
      {showNoteSheet && (
        <Col
          lg={4}
          className="scroll-hidden py-3 workflow-scroll-column"
          style={{ borderRight: "1px solid #ddd" }}
        >
          <div>
            <span
              className={`${themeMode === "dark" ? "workflow-para-dark" : "workflow-para"}`}
            >
              Note Sheet
            </span>
          </div>
          <hr />
          {showNoteSheetItems && (
            <div className="mt-3 workflow-column-scroll">
              {isNoteSheetLoading ? (
                <div className="workflow-note-sheet-loading">
                  {[1, 2].map((item) => (
                    <Skeleton
                      key={item}
                      variant="rounded"
                      height={118}
                      sx={{ mb: 1.25, borderRadius: "10px" }}
                    />
                  ))}
                </div>
              ) : isNoteSheetError ? (
                <Typography variant="body2" color="error">
                  Unable to load note sheet.
                </Typography>
              ) : noteSheetList.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No notes added yet.
                </Typography>
              ) : (
                noteSheetList.map((data) => (
                  <NoteSheet
                    key={data.key}
                    ParaTitle={data.ParaTitle}
                    MessageTo={data.MessageTo}
                    date={data.date}
                    time={data.time}
                    description={data.description}
                  />
                ))
              )}
            </div>
          )}
        </Col>
      )}

      <Col
        lg={showNoteSheet ? 3 : 5}
        className="py-3 workflow-scroll-column"
      >
        <div>
          <span
            className={`${themeMode === "dark" ? "workflow-para-dark" : "workflow-para"}`}
          >
            Timeline
          </span>
        </div>
        <hr />
        <div className="mt-3 workflow-column-scroll">
          {isHistoryLoading ? (
            <div className="workflow-timeline-loading">
              {[1, 2, 3].map((item) => (
                <div key={item} className="d-flex gap-3 mb-4">
                  <Skeleton variant="circular" width={48} height={48} />
                  <div className="flex-grow-1">
                    <Skeleton width="55%" height={24} />
                    <Skeleton width="75%" height={22} />
                    <Skeleton width="90%" height={38} />
                  </div>
                </div>
              ))}
            </div>
          ) : isHistoryError ? (
            <Typography variant="body2" color="error">
              Unable to load timeline.
            </Typography>
          ) : timelineList.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No workflow history available.
            </Typography>
          ) : (
            timelineList.map((data) => {
              return <Timeline key={data.key} data={data} />;
            })
          )}
        </div>
      </Col>
    </Row>
  );
});

Workflow.propTypes = {
  readOnly: PropTypes.bool,
  applicationId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  allocationProposalId: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
  showAllocation: PropTypes.bool,
  showNoteSheet: PropTypes.bool,
  showNoteSheetItems: PropTypes.bool,
  showScrutinyDecision: PropTypes.bool,
  decisionStatuses: PropTypes.array,
  decisionTargets: PropTypes.array,
  onDecisionChange: PropTypes.func,
  onSubmittingChange: PropTypes.func,
};

export default Workflow;
