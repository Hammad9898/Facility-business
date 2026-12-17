import { useQuery } from "@tanstack/react-query";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Button from "@mui/material/Button";
import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import {
  getApplicationInfoApplications,
  getApprovalDetailedReviewApplications,
  getChairmanFinalApprovalApplications,
  getDirectorReviewApplications,
  getGmApprovalApplications,
  getInitialScrutinyApplications,
  getManagerReviewApplications,
  getApplications,
  getReviewApplications,
} from "../../../api/dashboard/dashboard";
import { getPayments } from "../../../api/dashboard/payments";
import { getFinalApprovalLetterApplications } from "../../../api/dashboard/finalApprovalLetter";
import { getLicenseAgreementApplications } from "../../../api/dashboard/licenseAgreement";
import { getStatusStyles } from "../../../helper/getStatusStyle";
import { getColumns } from "../../../utils/getColumns";
import BusinessLogicComponet from "../../elements/businessLogicComponet";
import OpenDialogOnElementClick from "../../elements/OpenDialogOnElementClick";
import ApplicationInfoDialog from "../ApplicationInfo/ApplicationInfoDialog";
import CallforAdditionalDocumentDialog from "../CallforAdditionalDocument/CallforAdditionalDocumentDialog";
import FinalAgreementDialog from "../FinalAgreement/FinalAgreementDialog";
import FinalApprovalLetterDialog from "../FinalApprovalLetter/FinalApprovalLetterDialog";
import LicenseAgreementDialog from "../LicenseAgreement/LicenseAgreementDialog";
import GeneralNoticeDialog from "../GeneralNotice/GeneralNoticeDialog";
import InitialScrutinyDialog from "../InitialScrutiny/InitialScrutinyDialog";
import PaymentDialog from "../Payment/PaymentDialog";
import PaymentReceiptButton from "../Payment/PaymentReceiptButton";
import ProvisionalApprovalDialog from "../ProvisionalAgreement/ProvisionalApprovalDialog";
import ReviewStageDialog from "../ReviewStage/ReviewStageDialog";
import ShortComingNoticeDialog from "../ShortComingNotice/ShortComingNoticeDialog";
import AllotmentDialog from "../Allotment/AllotmentDialog";
import { getEligibleApplications } from "../../../api/dashboard/allotment";
import { decryptPayload } from "../../../helper/encryptPayload";
import FacilityWorkflowDialog from "../FacilityWorkflowDialog";

const normalize = (value = "") =>
  String(value)
    .replace(/[_/&-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

const getMenuIdentity = (menu) =>
  normalize([menu?.menuAlias, menu?.menuName, menu?.menuUrl].filter(Boolean).join(" "));

const getDialogConfig = (menu) => {
  const identity = getMenuIdentity(menu);

  if (identity.includes("license agreement")) {
    return {
      dialog: LicenseAgreementDialog,
      actionType: "license agreement",
    };
  }

  if (identity.includes("final approval letter")) {
    return {
      dialog: FinalApprovalLetterDialog,
      actionType: "final approval letter",
    };
  }

  const isReviewStage =
    identity.includes("detailed review") ||
    identity.includes("recommendation") ||
    identity.includes("manager review") ||
    identity.includes("general manager approval") ||
    identity.includes("gm approval") ||
    identity.includes("director review") ||
    identity.includes("chairman final approval");

  if (isReviewStage) {
    return { dialog: ReviewStageDialog, actionType: "review stage" };
  }

  if (identity.includes("application info")) {
    return { dialog: ApplicationInfoDialog };
  }
  if (identity.includes("initial scrutiny")) {
    return { dialog: InitialScrutinyDialog };
  }
  if (
    identity.includes("call for additional document") ||
    identity.includes("call for add doc")
  ) {
    return {
      dialog: CallforAdditionalDocumentDialog,
      actionType: "Call for Add Doc",
    };
  }
  if (identity.includes("short coming") || identity.includes("shortcoming")) {
    return { dialog: ShortComingNoticeDialog };
  }
  if (identity.includes("general notice")) {
    return { dialog: GeneralNoticeDialog };
  }
  if (
    identity.includes("provisional agreement") ||
    identity.includes("provisional approval")
  ) {
    return { dialog: ProvisionalApprovalDialog };
  }
  if (identity.includes("payment")) {
    return { dialog: PaymentDialog };
  }
  if (identity.includes("allotment")) {
    return { dialog: AllotmentDialog, actionType: "allotment" };
  }
  if (
    identity.includes("final agreement") ||
    identity.includes("final approval") ||
    identity.endsWith(" approval")
  ) {
    return { dialog: FinalAgreementDialog };
  }

  return null;
};

const getApiConfig = (menu) => {
  const identity = getMenuIdentity(menu);

  if (identity.includes("license agreement")) {
    return {
      queryKey: "license-agreement-applications",
      queryFn: getLicenseAgreementApplications,
    };
  }

  if (identity.includes("final approval letter")) {
    return {
      queryKey: "final-approval-letter-applications",
      queryFn: getFinalApprovalLetterApplications,
      isFinalApprovalLetter: true,
    };
  }

  if (identity.includes("application info")) {
    return {
      queryKey: "application-info",
      queryFn: getApplicationInfoApplications,
    };
  }

  if (identity.includes("initial scrutiny")) {
    return {
      queryKey: "initial-scrutiny-applications",
      queryFn: getInitialScrutinyApplications,
    };
  }

  if (identity.includes("detailed review")) {
    return {
      queryKey: "approval-detailed-review-applications",
      queryFn: getApprovalDetailedReviewApplications,
    };
  }
  if (identity.includes("recommendation")) {
    return {
      queryKey: "review-applications-recommendation",
      queryFn: getReviewApplications,
      stage: "Recommendation",
    };
  }
  if (identity.includes("provisional approval")) {
    return {
      queryKey: "review-applications-provisional-approval",
      queryFn: getReviewApplications,
      stage: "Provisional Approval",
    };
  }
  if (identity.includes("payment")) {
    return {
      queryKey: "payments",
      queryFn: getPayments,
      isPayment: true,
    };
  }
  if (identity.includes("manager review")) {
    return {
      queryKey: "manager-review-applications",
      queryFn: getManagerReviewApplications,
    };
  }
  if (
    identity.includes("general manager approval") ||
    identity.includes("gm approval")
  ) {
    return {
      queryKey: "gm-approval-applications",
      queryFn: getGmApprovalApplications,
    };
  }
  if (identity.includes("director review")) {
    return {
      queryKey: "director-review-applications",
      queryFn: getDirectorReviewApplications,
    };
  }
  if (identity.includes("chairman final approval")) {
    return {
      queryKey: "chairman-final-approval-applications",
      queryFn: getChairmanFinalApprovalApplications,
    };
  }

  if (identity.includes("allotment")) {
    return {
      queryKey: "allotment-eligible-applications",
      queryFn: getEligibleApplications,
    };
  }

  return {
    queryKey: "menu-applications",
    queryFn: getApplications,
    isGenericMenu: true,
  };
};

const genericColumns = [
  {
    field: "name",
    headerName: "Applicant Name",
    flex: 1,
    minWidth: 200,
    disableColumnMenu: true,
  },
  {
    field: "applicationType",
    headerName: "Application Type",
    flex: 1,
    minWidth: 200,
    disableColumnMenu: true,
  },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    minWidth: 150,
    disableColumnMenu: true,
    renderCell: (params) => (
      <span
        style={{
          padding: "5px 14px",
          borderRadius: "5px",
          fontWeight: "bold",
          ...getStatusStyles(params.value),
        }}
      >
        {params.value}
      </span>
    ),
  },
];

const facilityMockApplicants = [
  {
    applicantName: "Ahmed Raza",
    companyName: "Al Noor Export Industries",
    zone: "Karachi Export Processing Zone",
    contactNumber: "+92 300 1234567",
    email: "ahmed.raza@alnoorexports.test",
    submissionDate: "25 Nov 2026",
  },
  {
    applicantName: "Sara Khan",
    companyName: "Prime Manufacturing Limited",
    zone: "Sialkot Export Processing Zone",
    contactNumber: "+92 321 7654321",
    email: "sara.khan@primemfg.test",
    submissionDate: "24 Nov 2026",
  },
];

const getFacilityMockApplications = (menu, title) =>
  facilityMockApplicants.map((applicant, index) => ({
    ...applicant,
    id: `facility-${menu.menuId}-${index + 1}`,
    applicationNumber: `FM-${menu.menuId}-${String(index + 1).padStart(3, "0")}`,
    applicationType: title,
    status: index === 0 ? "Pending Review" : "In Progress",
    documents: [
      {
        id: `facility-${menu.menuId}-${index + 1}-application`,
        name: "Application Form",
        fileName: `application-${index + 1}.pdf`,
        size: "1.2 MB",
        status: "Available",
      },
      {
        id: `facility-${menu.menuId}-${index + 1}-supporting`,
        name: "Supporting Document",
        fileName: `supporting-document-${index + 1}.pdf`,
        size: "840 KB",
        status: "Available",
      },
    ],
  }));

const getFacilityMockColumns = (onProceed) => [
  {
    field: "applicationNumber",
    headerName: "Application No.",
    flex: 1,
    minWidth: 180,
    disableColumnMenu: true,
  },
  {
    field: "companyName",
    headerName: "Applicant / Company",
    flex: 1.35,
    minWidth: 230,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <div>
        <div>{row.applicantName}</div>
        <small>{row.companyName}</small>
      </div>
    ),
  },
  {
    field: "applicationType",
    headerName: "Application Type",
    flex: 1.2,
    minWidth: 220,
    disableColumnMenu: true,
  },
  {
    field: "submissionDate",
    headerName: "Submitted On",
    flex: 0.8,
    minWidth: 150,
    disableColumnMenu: true,
  },
  {
    field: "status",
    headerName: "Status",
    flex: 0.8,
    minWidth: 150,
    disableColumnMenu: true,
    renderCell: ({ value }) => (
      <span className="dashboard-status-pill" style={getStatusStyles(value)}>
        {value}
      </span>
    ),
  },
  {
    field: "actions",
    headerName: "Action",
    minWidth: 135,
    sortable: false,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <Button
        className="dashboard-action-button"
        variant="contained"
        endIcon={<ArrowForwardIosIcon />}
        onClick={() => onProceed(row)}
      >
        Proceed
      </Button>
    ),
  },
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
    : "Not submitted";

const getPaymentColumns = (menuId, refetch) => [
  {
    field: "applicationNumber",
    headerName: "Application No.",
    flex: 1,
    minWidth: 190,
    disableColumnMenu: true,
  },
  {
    field: "applicantName",
    headerName: "Applicant / Company",
    flex: 1,
    minWidth: 220,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <div>
        <div>{row.applicantName || "-"}</div>
        <small>{row.companyName || "-"}</small>
      </div>
    ),
  },
  {
    field: "invoiceNumber",
    headerName: "Invoice",
    flex: 1,
    minWidth: 210,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <div>
        <div>{row.invoice?.invoiceNumber || "-"}</div>
        <small>{row.invoice?.feeType || "-"}</small>
      </div>
    ),
  },
  {
    field: "amount",
    headerName: "Amount",
    minWidth: 150,
    flex: 0.8,
    disableColumnMenu: true,
    renderCell: ({ row }) =>
      formatAmount(row.invoice?.amount, row.invoice?.currency),
  },
  {
    field: "attempts",
    headerName: "Attempts",
    minWidth: 100,
    flex: 0.5,
    disableColumnMenu: true,
  },
  {
    field: "lastSubmittedAt",
    headerName: "Last Submitted",
    minWidth: 190,
    flex: 1,
    disableColumnMenu: true,
    renderCell: ({ row }) => formatDate(row.lastSubmittedAt),
  },
  {
    field: "status",
    headerName: "Status",
    minWidth: 175,
    flex: 0.8,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <span
        className="dashboard-status-pill"
        style={getStatusStyles(row.paymentStatus)}
      >
        {row.paymentStatus}
      </span>
    ),
  },
  {
    field: "actions",
    headerName: "Actions",
    minWidth: 310,
    flex: 1.25,
    sortable: false,
    disableColumnMenu: true,
    renderCell: ({ row }) => (
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <OpenDialogOnElementClick
          element={Button}
          elementProps={{
            className: "dashboard-action-button",
            variant: "contained",
            children:
              row.paymentStatus === "UnderVerification" ? "Review" : "View",
            endIcon: <ArrowForwardIosIcon />,
            sx: { "& .MuiButton-endIcon svg": { fontSize: 14 } },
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
      </div>
    ),
  },
];

export default function DashboardMenuAccordion({
  menu,
  expanded,
  onExpandedChange,
  useMockData = false,
}) {
  const dispatch = useDispatch();
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("All");
  const [finalLetterQueue, setFinalLetterQueue] = useState("All");
  const [selectedMockApplication, setSelectedMockApplication] = useState(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedSearch(searchInput.trim()), 350);
    return () => clearTimeout(timeoutId);
  }, [searchInput]);

  useEffect(() => {
    setPaginationModel((current) => ({ ...current, page: 0 }));
  }, [debouncedSearch]);

  useEffect(() => {
    setPaginationModel((current) => ({ ...current, page: 0 }));
  }, [paymentStatus, finalLetterQueue]);

  const dialogConfig = useMemo(() => getDialogConfig(menu), [menu]);
  const apiConfig = useMemo(() => getApiConfig(menu), [menu]);

  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "dashboard-menu-applications",
      apiConfig?.queryKey,
      {
        menuId: menu.menuId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch,
        stage: apiConfig?.stage,
        status:
          apiConfig?.isPayment && paymentStatus !== "All"
            ? paymentStatus
            : undefined,
        queue: apiConfig?.isFinalApprovalLetter
          ? finalLetterQueue
          : undefined,
      },
    ],
    queryFn: apiConfig?.queryFn,
    enabled:
      expanded &&
      !useMockData &&
      Boolean(apiConfig?.queryFn) &&
      menu.menuId !== undefined &&
      menu.menuId !== null,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
  });

  const extraDialogProps = useMemo(() => {
    if (dialogConfig?.actionType === "allotment") {
      return { menuId: menu.menuId };
    }
    return {};
  }, [dialogConfig, menu.menuId]);

  const title = menu.menuAlias || menu.menuName || "Applications";
  const mockApplications = useMemo(
    () => getFacilityMockApplications(menu, title),
    [menu, title]
  );
  const columns = useMemo(
    () =>
      useMockData
        ? getFacilityMockColumns(setSelectedMockApplication)
        : apiConfig?.isPayment
        ? getPaymentColumns(menu.menuId, refetch)
        : dialogConfig
        ? getColumns(
            dialogConfig.dialog,
            dispatch,
            dialogConfig.actionType,
            refetch,
            extraDialogProps
          )
        : genericColumns,
    [
      apiConfig?.isPayment,
      dialogConfig,
      dispatch,
      menu.menuId,
      refetch,
      extraDialogProps,
      useMockData,
    ]
  );

  const responsePayload = useMemo(
    () => {
      if (response?.data == null) return undefined;
      return apiConfig?.isGenericMenu
        ? decryptPayload(response.data)
        : response.data;
    },
    [apiConfig?.isGenericMenu, response?.data]
  );
  const payload = responsePayload?.data;
  const apiRows = useMemo(
    () =>
      Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : [],
    [payload]
  );
  const rows = useMemo(
    () =>
      useMockData
        ? mockApplications
        : apiRows.map((item, index) => ({
            ...item,
            id:
              item.id ??
              item.Id ??
              item.basicInfoId ??
              item.referenceId ??
              item.allotmentId ??
              item.documentWorkflowDetailId ??
              item.applicationId ??
              item.applicationNumber ??
              `${menu.menuId}-${index}`,
            name: item.applicantName || item.companyName || item.name || "-",
            applicationType:
              item.applicationType || item.applicationTypeName || "-",
            submissionDate: item.lastSubmittedAt || item.submittedOn,
            status: item.paymentStatus || item.status,
            action_User: item.applicationId,
          })),
    [apiRows, menu.menuId, mockApplications, useMockData]
  );

  return (
    <>
      <BusinessLogicComponet
        row={rows}
        columns={columns}
        title={title}
        paginationModel={paginationModel}
        setPaginationModel={(nextModel) =>
          setPaginationModel((currentModel) => ({
            ...nextModel,
            page:
              nextModel.pageSize !== currentModel.pageSize
                ? 0
                : nextModel.page,
          }))
        }
        totalCount={
          useMockData
            ? mockApplications.length
            : responsePayload?.totalCount ?? payload?.totalRecords ?? rows.length
        }
        expanded={expanded}
        onExpandedChange={onExpandedChange}
        isLoading={!useMockData && (isLoading || isFetching)}
        searchValue={useMockData ? undefined : searchInput}
        onSearchChange={useMockData ? undefined : setSearchInput}
        errorMessage={
          !useMockData && isError
            ? error?.response?.data?.message || "Unable to load applications."
            : ""
        }
        filterValue={
          apiConfig?.isPayment
            ? paymentStatus
            : apiConfig?.isFinalApprovalLetter
              ? finalLetterQueue
              : undefined
        }
        onFilterChange={
          apiConfig?.isPayment
            ? setPaymentStatus
            : apiConfig?.isFinalApprovalLetter
              ? setFinalLetterQueue
              : undefined
        }
        filterPlaceholder={
          apiConfig?.isPayment
            ? "Payment Status"
            : apiConfig?.isFinalApprovalLetter
              ? "Final Letter Queue"
              : undefined
        }
        filterOptions={
          apiConfig?.isPayment
            ? [
                { value: "All", label: "All Payments" },
                { value: "PaymentPending", label: "Payment Pending" },
                { value: "UnderVerification", label: "Under Verification" },
                { value: "Rejected", label: "Rejected" },
                { value: "Verified", label: "Verified" },
              ]
            : apiConfig?.isFinalApprovalLetter
              ? [
                  { value: "All", label: "All Final Letters" },
                  { value: "Preparation", label: "Preparation Queue" },
                  { value: "Review", label: "Review Queue" },
                ]
              : undefined
        }
      />
      {useMockData && (
        <FacilityWorkflowDialog
          open={Boolean(selectedMockApplication)}
          onClose={() => setSelectedMockApplication(null)}
          application={selectedMockApplication}
          menuTitle={title}
        />
      )}
    </>
  );
}

DashboardMenuAccordion.propTypes = {
  menu: PropTypes.shape({
    menuId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    menuName: PropTypes.string,
    menuAlias: PropTypes.string,
    menuUrl: PropTypes.string,
  }).isRequired,
  expanded: PropTypes.bool.isRequired,
  onExpandedChange: PropTypes.func.isRequired,
  useMockData: PropTypes.bool,
};
