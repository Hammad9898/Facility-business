import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Send as SendIcon,
  Search as SearchIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import {
  CERTIFIED_MODULES,
  createCertifiedActivity,
  getCertifiedApplicationLOV,
} from "../../../../api/certifiedApplications";
import {
  getApiErrorMessage,
  getRowsFromListPayload,
  getListPayload,
} from "../certifiedApplicationsUtils";
import OfficialLetterEditor from "../OfficialLetterEditor";
import { hasMeaningfulHtml } from "../certifiedApplicationsUtils";

const DEBOUNCE_DELAY = 500;
const PAGE_SIZE = 20;

const normalizeApplication = (item) => ({
  ...item,
  id: item.applicationHeaderId ?? item.id,
  applicationNo: item.applicationNo || item.applicationNumber || "--",
  applicantName:
    item.applicantName || item.applicant || item.name || "--",
  certificateNumber: item.certificateNumber || item.certificateNo || "",
  applicationType: item.applicationType || item.applicationTypeName || "",
});

export default function ShortComingCreateModal({
  open,
  onClose,
  menuId,
  onCreated,
}) {
  const queryClient = useQueryClient();
  const notifications = useNotifications();

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(0);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [dueDate, setDueDate] = useState("");
  const [noticeText, setNoticeText] = useState("");

  useEffect(() => {
    if (open) {
      setSearchTerm("");
      setDebouncedSearch("");
      setPage(0);
      setSelectedApplication(null);
      setDueDate("");
      setNoticeText("");
    }
  }, [open]);

  useEffect(() => {
    const handler = setTimeout(
      () => setDebouncedSearch(searchTerm),
      DEBOUNCE_DELAY,
    );
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const { data, isFetching, error } = useQuery({
    queryKey: [
      "certified-application-lov",
      { search: debouncedSearch, page, pageSize: PAGE_SIZE, menuId },
    ],
    queryFn: () =>
      getCertifiedApplicationLOV({
        pageNo: page + 1,
        pageSize: PAGE_SIZE,
        search: debouncedSearch,
        menuId,
      }),
    enabled: open && !selectedApplication,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const payload = getListPayload(data);
  const applications = getRowsFromListPayload(payload);
  const total = Number(
    payload?.TotalCount ??
      payload?.totalCount ??
      payload?.totalRecords ??
      applications.length,
  );
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const options = useMemo(
    () => applications.map(normalizeApplication),
    [applications],
  );

  const { mutate: submit, isPending: isSubmitting } = useMutation({
    mutationFn: (body) =>
      createCertifiedActivity(CERTIFIED_MODULES.shortComing, body),
    onSuccess: () => {
      notifications.show("Shortcoming notice created.", {
        severity: "success",
      });
      queryClient.invalidateQueries({
        queryKey: ["certified-applications"],
      });
      queryClient.invalidateQueries({
        queryKey: ["certified-application-activities"],
      });
      onCreated?.();
      onClose();
    },
    onError: (err) => {
      notifications.show(
        getApiErrorMessage(err, "Unable to create the notice."),
        { severity: "error" },
      );
    },
  });

  const handleClose = () => {
    if (isFetching || isSubmitting) return;
    onClose();
  };

  const handleSelect = (application) => {
    setNoticeText("");
    setSelectedApplication(application);
  };

  const handleBack = () => {
    setSelectedApplication(null);
  };

  const handleSubmit = () => {
    const applicationHeaderId =
      selectedApplication?.applicationHeaderId ?? selectedApplication?.id;

    submit({
      menuId,
      applicationHeaderId,
      dueDate: dueDate || null,
      noticeText,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      PaperProps={{
        sx: {
          height: { xs: "95dvh", sm: "90dvh" },
          maxHeight: { xs: "95dvh", sm: "90dvh" },
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        Create Shortcoming Notice
        <IconButton size="small" onClick={handleClose}>
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>
      <DialogContent
        dividers
        sx={{
          display: "grid",
          gap: 2,
          alignContent: "start",
          gridAutoRows: "max-content",
          flex: "1 1 0",
          height: 0,
          minHeight: 0,
          overflowY: "scroll !important",
          overflowX: "hidden",
          overscrollBehavior: "contain",
          scrollbarGutter: "stable",
          "&::-webkit-scrollbar": { width: 10 },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#98A2B3",
            borderRadius: 5,
          },
        }}
      >
        {!selectedApplication && (
          <>
            <Typography variant="body2" sx={{ color: "#667085" }}>
              Search for an application to initiate a shortcoming notice. You
              can search by application number, applicant name, or application
              type.
            </Typography>

            <Autocomplete
              options={options}
              getOptionLabel={(option) =>
                option.applicationNo !== "--"
                  ? option.applicationNo
                  : option.applicantName
              }
              isOptionEqualToValue={(option, value) =>
                option.id === value?.id
              }
              onInputChange={(event, value, reason) => {
                if (reason === "input") {
                  setSearchTerm(value || "");
                  setPage(0);
                }
              }}
              onChange={(_, value) => {
                if (value) handleSelect(value);
              }}
              loading={isFetching}
              renderInput={(params) => (
                <TextField
                  {...params}
                  size="small"
                  placeholder="Type to search applications..."
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <>
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 18 }} />
                        </InputAdornment>
                        {params.InputProps?.startAdornment}
                      </>
                    ),
                  }}
                />
              )}
              renderOption={(props, option) => (
                <Box
                  component="li"
                  {...props}
                  sx={{ py: 1, cursor: "pointer" }}
                >
                  <Box sx={{ display: "grid", gap: 0.25 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {option.applicationNo} — {option.applicantName}
                    </Typography>
                    {option.certificateNumber && (
                      <Typography
                        variant="caption"
                        sx={{ color: "#667085" }}
                      >
                        Certificate: {option.certificateNumber}
                      </Typography>
                    )}
                    {option.applicationType && (
                      <Typography
                        variant="caption"
                        sx={{ color: "#98A2B3" }}
                      >
                        Type: {option.applicationType}
                      </Typography>
                    )}
                  </Box>
                </Box>
              )}
              noOptionsText={
                isFetching ? "Loading..." : "No applications found."
              }
            />

            {applications.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  pt: 1,
                }}
              >
                <Typography variant="caption" sx={{ color: "#667085" }}>
                  {total > 0
                    ? `${total} application(s) found`
                    : "No applications found"}
                </Typography>
                {totalPages > 1 && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<ChevronLeftIcon sx={{ fontSize: 16 }} />}
                      disabled={page === 0 || isFetching}
                      onClick={() => setPage((p) => Math.max(0, p - 1))}
                    >
                      Prev
                    </Button>
                    <Typography variant="caption" sx={{ color: "#667085" }}>
                      Page {page + 1} of {totalPages}
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      endIcon={<ChevronRightIcon sx={{ fontSize: 16 }} />}
                      disabled={page + 1 >= totalPages || isFetching}
                      onClick={() =>
                        setPage((p) => (p + 1 < totalPages ? p + 1 : p))
                      }
                    >
                      Next
                    </Button>
                  </Box>
                )}
              </Box>
            )}

            {error && !applications.length && (
              <Alert severity="error">
                {getApiErrorMessage(error, "Unable to load applications.")}
              </Alert>
            )}
          </>
        )}

        {selectedApplication && (
          <>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="body2" sx={{ color: "#667085" }}>
                Application:{" "}
                <strong>
                  {selectedApplication.applicationNo || "--"}
                </strong>{" "}
                •{" "}
                <strong>{selectedApplication.applicantName}</strong>
              </Typography>
              <Button
                size="small"
                variant="outlined"
                onClick={handleBack}
                disabled={isFetching || isSubmitting}
              >
                Change Application
              </Button>
            </Box>

            <TextField
              label="Due Date"
              type="date"
              fullWidth
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              InputLabelProps={{ shrink: true }}
            />

            <OfficialLetterEditor
              module={CERTIFIED_MODULES.shortComing}
              applicationHeaderId={
                selectedApplication.applicationHeaderId ?? selectedApplication.id
              }
              menuId={menuId}
              title="Official Shortcoming Letter"
              value={noticeText}
              onChange={setNoticeText}
            />
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 2, flexShrink: 0, bgcolor: "background.paper" }}>
        {!selectedApplication ? (
          <Button
            onClick={handleClose}
            disabled={isFetching || isSubmitting}
          >
            Cancel
          </Button>
        ) : (
          <>
            <Button
              onClick={handleBack}
              disabled={isFetching || isSubmitting}
            >
              Back
            </Button>
            <Button
              variant="contained"
              startIcon={isSubmitting ? undefined : <SendIcon sx={{ fontSize: 15 }} />}
              disabled={
                !hasMeaningfulHtml(noticeText) ||
                isFetching ||
                isSubmitting
              }
              onClick={handleSubmit}
              sx={{
                bgcolor: "#1570EF",
                "&:hover": { bgcolor: "#1849A9" },
              }}
            >
              {isSubmitting ? "Creating..." : "Create Notice"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}

ShortComingCreateModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCreated: PropTypes.func,
};
