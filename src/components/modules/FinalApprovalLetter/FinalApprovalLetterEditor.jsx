import DownloadIcon from "@mui/icons-material/Download";
import SaveIcon from "@mui/icons-material/Save";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { ContentState, EditorState, convertFromHTML, convertToRaw } from "draft-js";
import draftToHtml from "draftjs-to-html";
import PropTypes from "prop-types";
import { useEffect, useMemo, useRef, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import {
  getFinalApprovalLetterPdfUrl,
  getFinalApprovalLetterRevisions,
  previewFinalApprovalLetter,
  saveFinalApprovalLetter,
} from "../../../api/dashboard/finalApprovalLetter";
import { downloadAuthenticatedFile } from "../../../helper/authenticatedFile";
import { resolvePayloadData } from "../../../helper/encryptPayload";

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

export default function FinalApprovalLetterEditor({
  applicationId,
  letter,
  isLoading = false,
  isError = false,
  value = "",
  onChange = noop,
}) {
  const notifications = useNotifications();
  const queryClient = useQueryClient();
  const canEdit = letter?.canEdit === true && letter?.status !== "Issued";
  const [tab, setTab] = useState(canEdit ? 0 : 1);
  const [previewHtml, setPreviewHtml] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [editorState, setEditorState] = useState(() => toEditorState(value));
  const lastHtml = useRef(value);

  useEffect(() => {
    setTab(canEdit ? 0 : 1);
  }, [applicationId, canEdit]);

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

  const { mutateAsync: saveLetter, isPending: isSaving } = useMutation({
    mutationFn: saveFinalApprovalLetter,
  });
  const { mutateAsync: previewLetter, isPending: isPreviewing } = useMutation({
    mutationFn: previewFinalApprovalLetter,
  });
  const { data: revisionsResponse, isFetching: isRevisionsLoading } = useQuery({
    queryKey: ["final-approval-letter-revisions", { applicationId }],
    queryFn: getFinalApprovalLetterRevisions,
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

  const handleEditorChange = (nextState) => {
    setEditorState(nextState);
    const html = draftToHtml(convertToRaw(nextState.getCurrentContent()));
    lastHtml.current = html;
    onChange(html);
  };

  const handleSave = async () => {
    try {
      const response = await saveLetter({
        applicationId,
        letterBody: value,
      });
      notifications.show(
        response?.data?.message || "Final approval letter saved.",
        { severity: "success" },
      );
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["final-approval-letter", { applicationId }],
        }),
        queryClient.invalidateQueries({
          queryKey: ["final-approval-letter-revisions", { applicationId }],
        }),
      ]);
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to save the final approval letter.",
        { severity: "error" },
      );
    }
  };

  const handleTabChange = async (_event, nextTab) => {
    setTab(nextTab);
    if (nextTab !== 1) return;
    try {
      const response = await previewLetter({
        applicationId,
        letterBody: canEdit ? value : undefined,
      });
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
        getFinalApprovalLetterPdfUrl(applicationId),
        `final-approval-${letter?.referenceNumber || applicationId}.pdf`,
      );
    } catch (error) {
      notifications.show(
        error?.response?.data?.message || "Unable to download the final approval letter.",
        { severity: "error" },
      );
    } finally {
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <Box className="final-letter-loading">
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return <Alert severity="error">Unable to load the final approval letter.</Alert>;
  }

  const serverPreview = letter?.renderedHtml || letter?.html || value;
  const resolvedPreviewHtml = resolvePreviewAssetUrls(
    previewHtml || serverPreview,
  );

  return (
    <Box className="final-letter-editor">
      <Box className="final-letter-editor__header">
        <Box>
          <StackHeader letter={letter} />
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Reference: {letter?.referenceNumber || "Not generated"}
          </Typography>
        </Box>
        <Box className="final-letter-editor__buttons">
          {canEdit && (
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
              disabled={isSaving || !value}
            >
              {isSaving ? "Saving..." : "Save Draft"}
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleDownload}
            disabled={isDownloading || !letter?.letterId}
          >
            {isDownloading ? "Downloading..." : "Download PDF"}
          </Button>
        </Box>
      </Box>

      {letter?.awaitingClarificationResponse && (
        <Alert severity="warning">
          Clarification response is pending for {letter.clarificationRequestedByName || "the requesting officer"}.
        </Alert>
      )}

      <Paper className="final-letter-editor__workspace" variant="outlined">
        <Tabs
          value={tab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
        >
          <Tab label="Edit Letter" disabled={!canEdit} />
          <Tab label="Preview Letter" />
          <Tab label="Revisions" />
        </Tabs>

        {tab === 0 && canEdit && (
          <Box className="final-letter-editor__edit">
            <Editor
              editorState={editorState}
              onEditorStateChange={handleEditorChange}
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
              toolbarStyle={{
                marginBottom: 12,
                borderColor: "#EAECF0",
                borderRadius: 8,
              }}
              editorStyle={{
                minHeight: 340,
                border: "1px solid #D0D5DD",
                borderRadius: 8,
                padding: "0 16px",
              }}
            />
          </Box>
        )}

        {tab === 1 && (
          <Box className="final-letter-editor__preview-wrap">
            {isPreviewing ? (
              <Box className="final-letter-loading">
                <CircularProgress />
              </Box>
            ) : (
              <Box
                className="final-letter-editor__preview"
                dangerouslySetInnerHTML={{
                  __html:
                    resolvedPreviewHtml || "<p>No preview is available.</p>",
                }}
              />
            )}
          </Box>
        )}

        {tab === 2 && (
          <Box className="final-letter-editor__revisions">
            {isRevisionsLoading ? (
              <CircularProgress size={26} />
            ) : revisions.length === 0 ? (
              <Typography color="text.secondary">
                No saved revisions are available.
              </Typography>
            ) : (
              revisions.map((revision, index) => (
                <Box
                  className="final-letter-editor__revision"
                  key={revision.id || revision.revisionId || index}
                >
                  <Box>
                    <Typography fontWeight={700}>
                      {revision.revisionNumber
                        ? `Revision ${revision.revisionNumber}`
                        : `Revision ${revisions.length - index}`}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {revision.editedByName ||
                        revision.createdByName ||
                        revision.userName ||
                        "EPZA Officer"}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {formatDateTime(
                      revision.editedAt ||
                        revision.createdAt ||
                        revision.revisionDate,
                    )}
                  </Typography>
                </Box>
              ))
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
}

function StackHeader({ letter }) {
  return (
    <Box className="final-letter-editor__title-row">
      <Typography variant="h6" fontWeight={800}>
        Official Final Approval Letter
      </Typography>
      <Chip
        size="small"
        label={letter?.status || "Draft"}
        color={letter?.status === "Issued" ? "success" : "warning"}
      />
    </Box>
  );
}

StackHeader.propTypes = { letter: PropTypes.object };

FinalApprovalLetterEditor.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  letter: PropTypes.object,
  isLoading: PropTypes.bool,
  isError: PropTypes.bool,
  value: PropTypes.string,
  onChange: PropTypes.func,
};
