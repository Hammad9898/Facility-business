import DownloadIcon from "@mui/icons-material/Download";
import SaveIcon from "@mui/icons-material/Save";
import { Alert, Box, Button, CircularProgress, Tab, Tabs, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { ContentState, EditorState, convertFromHTML, convertToRaw } from "draft-js";
import draftToHtml from "draftjs-to-html";
import PropTypes from "prop-types";
import { useEffect, useMemo, useRef, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import {
  getProvisionalApprovalLetterPdfUrl,
  getProvisionalApprovalLetterRevisions,
  previewProvisionalApprovalLetter,
  saveProvisionalApprovalLetter,
} from "../../../../api/dashboard/investmentWorkflow";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import { downloadAuthenticatedFile } from "../../../../helper/authenticatedFile";

const noop = () => {};

const toEditorState = (html = "") => {
  const blocks = convertFromHTML(html || "<p></p>");
  return EditorState.createWithContent(
    ContentState.createFromBlockArray(blocks.contentBlocks, blocks.entityMap),
  );
};

const formatDateTime = (value) => {
  if (!value) return "-";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString();
};

const resolvePreviewAssetUrls = (html = "") => {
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

export default function ProvisionalApproval({
  applicationId,
  letter,
  isLoading = false,
  isError = false,
  readOnly = false,
  value = "",
  onChange = noop,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState(0);
  const [previewHtml, setPreviewHtml] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [editorState, setEditorState] = useState(() => toEditorState(value));
  const lastHtml = useRef(value);
  const canEdit = !readOnly && letter?.canEdit === true;

  useEffect(() => {
    setTab(canEdit ? 0 : 1);
  }, [canEdit]);

  const { mutateAsync: saveLetter, isPending: isSaving } = useMutation({
    mutationFn: saveProvisionalApprovalLetter,
  });
  const { mutateAsync: previewLetter, isPending: isPreviewing } = useMutation({
    mutationFn: previewProvisionalApprovalLetter,
  });
  const { data: revisionsResponse, isFetching: isRevisionsLoading } = useQuery({
    queryKey: ["provisional-approval-letter-revisions", { applicationId }],
    queryFn: getProvisionalApprovalLetterRevisions,
    enabled: tab === 2 && applicationId != null,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const revisions = useMemo(() => {
    const payload = revisionsResponse
      ? resolvePayloadData(revisionsResponse.data)
      : [];
    if (Array.isArray(payload)) return payload;
    return payload?.data || payload?.items || payload?.revisions || [];
  }, [revisionsResponse]);

  useEffect(() => {
    const body = letter?.body || letter?.letterBody || "";
    if (!body || value) return;
    lastHtml.current = body;
    setEditorState(toEditorState(body));
    onChange(body);
  }, [letter?.body, letter?.letterBody, onChange, value]);

  useEffect(() => {
    if (value === lastHtml.current) return;
    lastHtml.current = value;
    setEditorState(toEditorState(value));
  }, [value]);

  const handleEditorChange = (nextState) => {
    setEditorState(nextState);
    const html = draftToHtml(convertToRaw(nextState.getCurrentContent()));
    lastHtml.current = html;
    onChange(html);
  };

  const handleSave = async () => {
    try {
      const response = await saveLetter({ applicationId, body: value });
      const payload = resolvePayloadData(response?.data);
      notifications.show(payload?.message || "Letter saved successfully.", {
        severity: "success",
      });
      await queryClient.invalidateQueries({
        queryKey: ["provisional-approval-letter", { applicationId }],
      });
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to save the letter.",
        { severity: "error" },
      );
    }
  };

  const handleTabChange = async (_event, nextTab) => {
    setTab(nextTab);
    if (nextTab !== 1 || !canEdit) return;
    try {
      const response = await previewLetter({ applicationId, body: value });
      const payload = resolvePayloadData(response?.data);
      setPreviewHtml(
        payload?.renderedHtml || payload?.html || payload?.body || value,
      );
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to generate the letter preview.",
        { severity: "error" },
      );
    }
  };

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      await downloadAuthenticatedFile(
        getProvisionalApprovalLetterPdfUrl(applicationId),
        `provisional-approval-${letter?.referenceNumber || applicationId}.pdf`,
      );
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to download the approval letter.",
        { severity: "error" },
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return <Box sx={{ minHeight: 360, display: "grid", placeItems: "center" }}><CircularProgress /></Box>;
  }
  if (isError) {
    return <Alert severity="error">Unable to load the provisional approval letter.</Alert>;
  }

  const serverPreview = letter?.renderedHtml || letter?.html || value;
  const resolvedPreviewHtml = resolvePreviewAssetUrls(
    previewHtml || serverPreview,
  );

  return (
    <Box
      sx={{
        display: "grid",
        gap: { xs: 2, md: 2.5 },
        minHeight: "58vh",
        minWidth: 0,
        p: { xs: 2, sm: 2.5, md: 3 },
        pb: { xs: 4, md: 5 },
        boxSizing: "border-box",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, flexWrap: "wrap", gap: 1.5 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Provisional Approval Letter</Typography>
          <Typography variant="body2" color="text.secondary">
            Reference: {letter?.referenceNumber || "Not generated"}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {canEdit && (
            <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave} disabled={isSaving || !value}>
              {isSaving ? "Saving..." : "Save Draft"}
            </Button>
          )}
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleDownload} disabled={isDownloading}>
            {isDownloading ? "Downloading..." : "Download PDF"}
          </Button>
        </Box>
      </Box>

      <Box sx={{ border: "1px solid #EAECF0", borderRadius: 2, overflow: "hidden", minWidth: 0 }}>
        <Tabs
          value={tab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ px: { xs: 1, sm: 2 }, borderBottom: "1px solid #EAECF0" }}
        >
          <Tab label="Edit Letter" disabled={!canEdit} />
          <Tab label="Preview Letter" />
        </Tabs>
        {tab === 0 && canEdit && (
          <Box sx={{ p: 2 }}>
            <Editor
              editorState={editorState}
              onEditorStateChange={handleEditorChange}
              toolbar={{ options: ["inline", "blockType", "list", "textAlign", "link", "history"] }}
              toolbarStyle={{ marginBottom: 12, borderColor: "#EAECF0", borderRadius: 6 }}
              editorStyle={{ minHeight: 320, border: "1px solid #D0D5DD", borderRadius: 6, padding: "0 14px" }}
            />
          </Box>
        )}
        {tab === 1 && (
          isPreviewing ? (
            <Box sx={{ minHeight: 320, display: "grid", placeItems: "center" }}><CircularProgress /></Box>
          ) : (
            <Box sx={{ m: 2, p: 3, minHeight: 320, overflow: "auto", border: "1px solid #EAECF0", bgcolor: "white", color: "#101828" }} dangerouslySetInnerHTML={{ __html: resolvedPreviewHtml }} />
          )
        )}
        {tab === 2 && (
          <Box sx={{ p: 2, display: "grid", gap: 1 }}>
            {isRevisionsLoading ? <CircularProgress size={24} /> : revisions.length === 0 ? (
              <Typography color="text.secondary">No letter revisions are available.</Typography>
            ) : revisions.map((revision, index) => (
              <Box key={revision.id || revision.revisionId || index} sx={{ border: "1px solid #EAECF0", borderRadius: 1.5, p: 1.5 }}>
                <Typography sx={{ fontWeight: 700 }}>{revision.editedByName || revision.createdByName || `Revision ${index + 1}`}</Typography>
                <Typography variant="body2" color="text.secondary">{formatDateTime(revision.editedAt || revision.createdAt || revision.revisionDate)}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}

ProvisionalApproval.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  letter: PropTypes.object,
  isLoading: PropTypes.bool,
  isError: PropTypes.bool,
  readOnly: PropTypes.bool,
  value: PropTypes.string,
  onChange: PropTypes.func,
};
