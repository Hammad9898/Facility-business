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
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import {
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Add as PlusIcon,
  Delete as Trash2Icon,
  Search as SearchIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import {
  CERTIFIED_MODULES,
  createCertifiedActivity,
  getCertifiedApplicationLOV,
  getCertifiedDocumentTypes,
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
  applicationTypeId:
    item.applicationTypeId ?? item.applicationType?.id ?? null,
});

const emptyDocument = () => ({ documentName: "", documentTypeId: "" });

export default function AdditionalDocCreateModal({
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
  const [letterBody, setLetterBody] = useState("");
  const [documents, setDocuments] = useState([emptyDocument()]);

  useEffect(() => {
    if (open) {
      setSearchTerm("");
      setDebouncedSearch("");
      setPage(0);
      setSelectedApplication(null);
      setDueDate("");
      setLetterBody("");
      setDocuments([emptyDocument()]);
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

  const {
    data: documentTypesResponse,
    isFetching: isDocumentTypesFetching,
    error: documentTypesError,
  } = useQuery({
      queryKey: [
        "certified-document-types",
        selectedApplication?.applicationTypeId,
        menuId,
      ],
      queryFn: () =>
        getCertifiedDocumentTypes({
          applicationTypeId: selectedApplication?.applicationTypeId,
          menuId,
        }),
      enabled: Boolean(selectedApplication?.applicationTypeId && menuId),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    });

  const documentTypes = useMemo(
    () =>
      getRowsFromListPayload(getListPayload(documentTypesResponse)).map(
        (item) => ({
          id: item.documentTypeId ?? item.id ?? item.value,
          name:
            item.documentTypeName ??
            item.documentName ??
            item.name ??
            item.label,
        }),
      ),
    [documentTypesResponse],
  );

  const { mutate: submit, isPending: isSubmitting } = useMutation({
    mutationFn: (body) =>
      createCertifiedActivity(CERTIFIED_MODULES.additionalDocuments, body),
    onSuccess: () => {
      notifications.show("Additional document request created.", {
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
        getApiErrorMessage(err, "Unable to create the request."),
        { severity: "error" },
      );
    },
  });

  const handleClose = () => {
    if (isFetching || isSubmitting) return;
    onClose();
  };

  const handleSelect = (application) => {
    setDueDate("");
    setLetterBody("");
    setDocuments([emptyDocument()]);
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
      letterBody,
      dueDate: dueDate || null,
      documents: documents
        .filter(
          (doc) =>
            doc.documentName.trim() && Number(doc.documentTypeId) > 0,
        )
        .map((doc) => ({
          documentName: doc.documentName.trim(),
          documentTypeId: Number(doc.documentTypeId),
        })),
    });
  };

  const canSubmit =
    hasMeaningfulHtml(letterBody) &&
    documents.some(
      (doc) => doc.documentName.trim() && Number(doc.documentTypeId) > 0,
    );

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
        Create Additional Document Request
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
              Search for an application to request additional documents. You can
              search by application number, applicant name, or application type.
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

            <Box>
              <Typography sx={{ fontWeight: 700, color: "#101828", mb: 1 }}>
                Requested Documents
              </Typography>
              {documentTypesError && (
                <Alert severity="error" sx={{ mb: 1 }}>
                  {getApiErrorMessage(
                    documentTypesError,
                    "Unable to load document types.",
                  )}
                </Alert>
              )}
              {documents.map((doc, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "240px 1fr auto" },
                    gap: 1,
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <TextField
                    select
                    label="Document Type"
                    size="small"
                    value={doc.documentTypeId}
                    disabled={isDocumentTypesFetching || !selectedApplication.applicationTypeId}
                    onChange={(event) =>
                      setDocuments((current) =>
                        current.map((item, i) =>
                          i === index
                            ? { ...item, documentTypeId: event.target.value }
                            : item,
                        ),
                      )
                    }
                  >
                    {documentTypes.map((documentType) => (
                      <MenuItem key={documentType.id} value={documentType.id}>
                        {documentType.name}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    label={`Clarification ${index + 1}`}
                    size="small"
                    fullWidth
                    value={doc.documentName}
                    onChange={(event) =>
                      setDocuments((current) =>
                        current.map((item, i) =>
                          i === index
                            ? { ...item, documentName: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                  <IconButton
                    size="small"
                    disabled={documents.length === 1}
                    onClick={() =>
                      setDocuments((current) =>
                        current.filter((_, i) => i !== index),
                      )
                    }
                  >
                    <Trash2Icon sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              ))}
              <Button
                size="small"
                startIcon={<PlusIcon sx={{ fontSize: 14 }} />}
                onClick={() =>
                  setDocuments((current) => [...current, emptyDocument()])
                }
                sx={{ color: "#1570EF" }}
              >
                Add Document
              </Button>
            </Box>

            <OfficialLetterEditor
              module={CERTIFIED_MODULES.additionalDocuments}
              applicationHeaderId={
                selectedApplication.applicationHeaderId ?? selectedApplication.id
              }
              menuId={menuId}
              documents={documents
                .filter(
                  (document) =>
                    document.documentName.trim() &&
                    Number(document.documentTypeId) > 0,
                )
                .map((document) => ({
                  documentTypeId: Number(document.documentTypeId),
                  documentName: document.documentName.trim(),
                }))}
              title="Official Additional Document Letter"
              value={letterBody}
              onChange={setLetterBody}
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
              startIcon={isSubmitting ? undefined : <PlusIcon sx={{ fontSize: 15 }} />}
              disabled={!canSubmit || isSubmitting}
              onClick={handleSubmit}
              sx={{
                bgcolor: "#1570EF",
                "&:hover": { bgcolor: "#1849A9" },
              }}
            >
              {isSubmitting ? "Submitting..." : "Submit Request"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}

AdditionalDocCreateModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCreated: PropTypes.func,
};
