import PropTypes from "prop-types";
import { Fragment, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  IconButton,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  ExpandMore as ChevronDownIcon,
  Assignment as ClipboardListIcon,
  Add as PlusIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUserMenus } from "../../../api/user";
import { flattenUserMenus } from "../../../helpers/menu";
import { getCertifiedApplications } from "../../../api/certifiedApplications";
import CertifiedApplicationActivitiesRow from "./CertifiedApplicationActivitiesRow";

export default function CertifiedApplicationsPage({
  module,
  menuMatcher,
  fallbackTitle,
  newActivityLabel,
  InitiateDialog,
  ActivityDialog,
  headerRightElement,
  initiateForApplication: externalInitiateForApplication,
  setInitiateForApplication: externalSetInitiateForApplication,
  createModalOpen: externalCreateModalOpen,
  setCreateModalOpen: externalSetCreateModalOpen,
  CreateModal,
  showInitiateAction = true,
  showCurrentStage = false,
  preferMatchedMenuId = false,
  pageSubtitle = "Manage activities for applications",
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [internalInitiateForApplication, setInternalInitiateForApplication] =
    useState(null);
  const [internalCreateModalOpen, setInternalCreateModalOpen] = useState(false);
  const [selectedActivityId, setSelectedActivityId] = useState(null);

  const initiateForApplication =
    externalInitiateForApplication ?? internalInitiateForApplication;
  const setInitiateForApplication =
    externalSetInitiateForApplication ?? setInternalInitiateForApplication;
  const createModalOpen = externalCreateModalOpen ?? internalCreateModalOpen;
  const setCreateModalOpen =
    externalSetCreateModalOpen ?? setInternalCreateModalOpen;

  const { data: menuResponse, isFetching: isMenuFetching } = useQuery({
    queryKey: ["get user menus"],
    queryFn: getUserMenus,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const menu = useMemo(() => {
    const menus = flattenUserMenus(menuResponse?.data?.data?.getMenuUserWises);
    const index = menus.findIndex((item) => menuMatcher(item));
    if (index === -1) return null;
    return {
      ...menus[index],
      displaySequence: menus[index].sequenceNo || index + 1,
    };
  }, [menuResponse, menuMatcher]);

  const [searchParams] = useSearchParams();
  const menuParam = searchParams.get("M");
  const menuId = preferMatchedMenuId
    ? (menu?.id ? Number(menu.id) : undefined)
    : Number(menuParam) || (menu?.id ? Number(menu.id) : undefined);

  const {
    data: applicationsResponse,
    isFetching: isApplicationsFetching,
    error: applicationsError,
  } = useQuery({
    queryKey: ["certified-applications", module, page, rowsPerPage, search, menuId],
    queryFn: () =>
      getCertifiedApplications(module, {
        pageNo: page + 1,
        pageSize: rowsPerPage,
        search,
        menuId,
      }),
    enabled: Boolean(menu),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const payload = applicationsResponse?.data?.data ?? applicationsResponse?.data ?? {};
  const rows = Array.isArray(payload)
    ? payload
    : (payload?.items ?? payload?.records ?? payload?.data ?? []);
  const total = Number(
    payload?.TotalCount ??
      payload?.totalCount ??
      payload?.totalRecords ??
      rows.length,
  );

  const handleSearchChange = (event) => {
    setSearch(event.target.value);
    setPage(0);
    setExpandedRowId(null);
  };

  const toggleExpandedRow = (rowId) => {
    setExpandedRowId((current) => (current === rowId ? null : rowId));
  };

  const visibleTableColumns = showInitiateAction
    ? [
        "Application No.",
        "Applicant",
        showCurrentStage ? "Current Stage" : "Certificate No.",
        "Latest Activity",
        "Action",
      ]
    : [
        "Application No.",
        "Applicant",
        showCurrentStage ? "Current Stage" : "Certificate No.",
        "Latest Activity",
      ];

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: 3,
        backgroundColor: "transparent",
      }}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: "#101828" }}>
          {menu?.label || fallbackTitle}
        </Typography>
        <Typography variant="body2" sx={{ color: "#667085", mt: 0.5 }}>
          {pageSubtitle}
        </Typography>
        {menu && !isApplicationsFetching && (
          <Chip
            label={`Applications: ${total}`}
            size="small"
            sx={{ mt: 1, bgcolor: "#EBF5FF", color: "#1570EF", fontWeight: 600 }}
          />
        )}
      </Box>

      <Box
        sx={{
          border: "1px solid #EAECF0",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            minHeight: 62,
            px: 2.5,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            bgcolor: "#F8FAFC",
            borderBottom: "1px solid #EAECF0",
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "8px",
              bgcolor: "#EBF5FF",
              color: "#1570EF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ClipboardListIcon sx={{ fontSize: 19 }} />
          </Box>
          <Typography sx={{ color: "#101828", fontWeight: 700 }}>
            {menu?.label || fallbackTitle}
          </Typography>
          {menu && (
            <Chip
              label={String(menu.displaySequence).padStart(2, "0")}
              size="small"
              sx={{ bgcolor: "#EBF5FF", color: "#1570EF", fontWeight: 700 }}
            />
          )}
        </Box>

        <Box sx={{ px: 2.5, pb: 2.5, pt: 2 }}>
          {isMenuFetching && !menu ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
              <CircularProgress size={26} sx={{ color: "#1570EF" }} />
            </Box>
          ) : !menu ? (
            <Typography sx={{ color: "#667085", py: 4, textAlign: "center" }}>
              You do not have access to {fallbackTitle} applications.
            </Typography>
          ) : (
            <>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                  gap: 1,
                  flexWrap: "wrap",
                }}
              >
                <TextField
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search applications"
                  size="small"
                  sx={{ width: { xs: "100%", sm: 340 } }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 18 }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                {headerRightElement}
              </Box>

              <Box
                sx={{
                  border: "1px solid #EAECF0",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}
              >
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                        {visibleTableColumns.map((column) => (
                          <TableCell
                            key={column}
                            sx={{ color: "#475467", fontWeight: 700 }}
                          >
                            {column}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {isApplicationsFetching ? (
                        <TableRow>
                          <TableCell
                            colSpan={visibleTableColumns.length}
                            align="center"
                            sx={{ py: 4 }}
                          >
                            <CircularProgress size={26} sx={{ color: "#1570EF" }} />
                          </TableCell>
                        </TableRow>
                      ) : applicationsError ? (
                        <TableRow>
                          <TableCell
                            colSpan={visibleTableColumns.length}
                            align="center"
                            sx={{ color: "#B42318", py: 4 }}
                          >
                            {applicationsError?.response?.data?.message ||
                              "Unable to load applications."}
                          </TableCell>
                        </TableRow>
                      ) : rows.length ? (
                        rows.map((row, index) => {
                          const rowId =
                            row.applicationHeaderId ?? row.id ?? index;
                          const isExpanded = expandedRowId === rowId;

                          return (
                            <Fragment key={rowId}>
                              <TableRow hover>
                                <TableCell>
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 0.5,
                                    }}
                                  >
                                    <IconButton
                                      size="small"
                                      aria-label={
                                        isExpanded
                                          ? "Collapse activities"
                                          : "Expand activities"
                                      }
                                      aria-expanded={isExpanded}
                                      onClick={() => toggleExpandedRow(rowId)}
                                      sx={{
                                        color: "#1570EF",
                                        transform: isExpanded
                                          ? "rotate(180deg)"
                                          : "none",
                                        transition: "transform 160ms ease",
                                      }}
                                    >
                                      <ChevronDownIcon sx={{ fontSize: 17 }} />
                                    </IconButton>
                                    {row.applicationNo || "--"}
                                  </Box>
                                </TableCell>
                                <TableCell>
                                  {row.applicantName || row.applicant || "--"}
                                </TableCell>
                                <TableCell>
                                  {showCurrentStage
                                    ? row.currentStageName ||
                                      row.currentStage ||
                                      row.workflowStage ||
                                      "--"
                                    : row.certificateNumber ||
                                      row.certificateNo ||
                                      "--"}
                                </TableCell>
                                <TableCell>
                                  {row.latestActivityStatus ? (
                                    <Chip
                                      label={row.latestActivityStatus}
                                      size="small"
                                      sx={{
                                        bgcolor: "#EBF5FF",
                                        color: "#1570EF",
                                        fontWeight: 700,
                                      }}
                                    />
                                  ) : (
                                    <Typography
                                      variant="body2"
                                      sx={{ color: "#98A2B3" }}
                                    >
                                      No activity yet
                                    </Typography>
                                  )}
                                </TableCell>
                                {showInitiateAction && (
                                  <TableCell>
                                    <Button
                                      variant="contained"
                                      size="small"
                                      startIcon={<PlusIcon sx={{ fontSize: 15 }} />}
                                      onClick={() =>
                                        setInitiateForApplication(row)
                                      }
                                      sx={{
                                        bgcolor: "#1570EF",
                                        textTransform: "capitalize",
                                        boxShadow: "none",
                                        "&:hover": {
                                          bgcolor: "#1849A9",
                                          boxShadow: "none",
                                        },
                                      }}
                                    >
                                      {newActivityLabel}
                                    </Button>
                                  </TableCell>
                                )}
                              </TableRow>

                              {isExpanded && (
                                <TableRow>
                                  <TableCell
                                    colSpan={visibleTableColumns.length}
                                    sx={{ borderBottom: 0, p: 0 }}
                                  >
                                    <CertifiedApplicationActivitiesRow
                                      module={module}
                                      applicationHeaderId={rowId}
                                      menuId={menuId}
                                      onViewActivity={setSelectedActivityId}
                                    />
                                  </TableCell>
                                </TableRow>
                              )}
                            </Fragment>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={visibleTableColumns.length}
                            align="center"
                            sx={{ color: "#667085", py: 4 }}
                          >
                            No applications found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>

                <TablePagination
                  component="div"
                  count={total}
                  page={page}
                  onPageChange={(_, nextPage) => {
                    setPage(nextPage);
                    setExpandedRowId(null);
                  }}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={(event) => {
                    setRowsPerPage(Number(event.target.value));
                    setPage(0);
                    setExpandedRowId(null);
                  }}
                  rowsPerPageOptions={[5, 10, 25]}
                  labelRowsPerPage="Rows per page:"
                  sx={{ borderTop: "1px solid #EAECF0" }}
                />
              </Box>
            </>
          )}
        </Box>
      </Box>

      {InitiateDialog && (
        <InitiateDialog
          open={Boolean(initiateForApplication)}
          onClose={() => setInitiateForApplication(null)}
          application={initiateForApplication}
          menuId={menuId}
          onCreated={() => setInitiateForApplication(null)}
        />
      )}

      {ActivityDialog && (
        <ActivityDialog
          open={Boolean(selectedActivityId)}
          onClose={() => setSelectedActivityId(null)}
          module={module}
          activityId={selectedActivityId}
          menuId={menuId}
        />
      )}

      {CreateModal && (
        <CreateModal
          open={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          menuId={menuId}
          onCreated={() => setCreateModalOpen(false)}
        />
      )}
    </Container>
  );
}

CertifiedApplicationsPage.propTypes = {
  module: PropTypes.string.isRequired,
  menuMatcher: PropTypes.func.isRequired,
  fallbackTitle: PropTypes.string.isRequired,
  newActivityLabel: PropTypes.string.isRequired,
  InitiateDialog: PropTypes.elementType,
  ActivityDialog: PropTypes.elementType,
  headerRightElement: PropTypes.node,
  initiateForApplication: PropTypes.object,
  setInitiateForApplication: PropTypes.func,
  createModalOpen: PropTypes.bool,
  setCreateModalOpen: PropTypes.func,
  CreateModal: PropTypes.elementType,
  showInitiateAction: PropTypes.bool,
  showCurrentStage: PropTypes.bool,
  preferMatchedMenuId: PropTypes.bool,
  pageSubtitle: PropTypes.string,
};
