import PropTypes from "prop-types";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import {
  ContentState,
  EditorState,
  convertFromHTML,
  convertToRaw,
} from "draft-js";
import draftToHtml from "draftjs-to-html";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { getCertifiedLetterPreview } from "../../../api/certifiedApplications";
import {
  getListPayload,
  hasMeaningfulHtml,
} from "./certifiedApplicationsUtils";

const EMPTY_DOCUMENTS = [];

const toEditorState = (html = "") => {
  const blocks = convertFromHTML(html || "<p></p>");
  const content = ContentState.createFromBlockArray(
    blocks.contentBlocks,
    blocks.entityMap,
  );
  return EditorState.createWithContent(content);
};

export default function OfficialLetterEditor({
  module,
  applicationHeaderId,
  menuId,
  documents = EMPTY_DOCUMENTS,
  subject = "",
  title,
  value,
  onChange,
}) {
  const [tab, setTab] = useState(0);
  const [editorState, setEditorState] = useState(() => toEditorState(value));
  const [previewDocuments, setPreviewDocuments] = useState(documents);
  const [previewSubject, setPreviewSubject] = useState(subject);
  const lastHtml = useRef(value || "");
  const requiresSubject = module === "GeneralCorrespondence";
  const canLoadPreview =
    Boolean(applicationHeaderId && menuId) &&
    (!requiresSubject || Boolean(previewSubject.trim()));

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPreviewDocuments(documents);
      setPreviewSubject(subject);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [documents, subject]);

  const { data, isFetching, error } = useQuery({
    queryKey: [
      "certified-letter-preview",
      module,
      applicationHeaderId,
      menuId,
      previewDocuments,
      previewSubject,
    ],
    queryFn: () =>
      getCertifiedLetterPreview({
        module,
        applicationHeaderId,
        menuId,
        documents: previewDocuments,
        subject: previewSubject || undefined,
      }),
    enabled: canLoadPreview,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const letter = getListPayload(data);
  const templateBody = letter?.body || letter?.letterBody || "";

  useEffect(() => {
    if (!templateBody || hasMeaningfulHtml(value)) return;
    lastHtml.current = templateBody;
    setEditorState(toEditorState(templateBody));
    onChange(templateBody);
  }, [onChange, templateBody, value]);

  useEffect(() => {
    if (value === lastHtml.current) return;
    lastHtml.current = value || "";
    setEditorState(toEditorState(value));
  }, [value]);

  const previewHtml = useMemo(() => {
    const rendered = letter?.renderedHtml || letter?.html || "";
    if (rendered && templateBody && rendered.includes(templateBody)) {
      return rendered.replace(templateBody, value || templateBody);
    }
    if (rendered && !hasMeaningfulHtml(value)) return rendered;
    return value || templateBody;
  }, [letter?.html, letter?.renderedHtml, templateBody, value]);

  const handleEditorChange = (nextState) => {
    setEditorState(nextState);
    const html = draftToHtml(convertToRaw(nextState.getCurrentContent()));
    lastHtml.current = html;
    onChange(html);
  };

  return (
    <Box
      sx={{
        border: "1px solid #EAECF0",
        borderRadius: 2,
        overflow: "hidden",
        minWidth: 0,
        maxWidth: "100%",
        width: "100%",
        minHeight: { xs: 420, sm: 500 },
        height: "max-content",
        alignSelf: "start",
      }}
    >
      <Box sx={{ px: 2, py: 1.5, bgcolor: "#F8FAFC" }}>
        <Typography sx={{ fontWeight: 700, color: "#101828" }}>
          {title}
        </Typography>
        <Typography variant="caption" sx={{ color: "#667085" }}>
          Letterhead, reference number and applicant details are supplied by the backend template.
        </Typography>
      </Box>

      {isFetching && !hasMeaningfulHtml(value) ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
          <CircularProgress size={18} />
          <Typography variant="body2">Loading official letter template...</Typography>
        </Box>
      ) : (
        <>
          {error && (
            <Alert severity="warning" sx={{ m: 2, mb: 0 }}>
              Letter template could not be loaded. The letter can still be entered manually.
            </Alert>
          )}
          <Tabs value={tab} onChange={(_, nextTab) => setTab(nextTab)} sx={{ px: 2 }}>
            <Tab label="Edit Letter" />
            <Tab label="Preview Letter" />
          </Tabs>
          {tab === 0 ? (
            <Box sx={{ p: 2 }}>
              <Editor
                editorState={editorState}
                onEditorStateChange={handleEditorChange}
                toolbar={{
                  options: ["inline", "blockType", "list", "textAlign", "link", "history"],
                }}
                toolbarStyle={{ border: "1px solid #D0D5DD", borderRadius: 6 }}
                editorStyle={{
                  minHeight: 260,
                  border: "1px solid #D0D5DD",
                  borderRadius: 6,
                  padding: "0 12px",
                  overflowY: "auto",
                }}
              />
            </Box>
          ) : (
            <Box
              sx={{
                m: 2,
                p: { xs: 1.5, sm: 3 },
                minHeight: 220,
                overflowX: "auto",
                overflowY: "visible",
                border: "1px solid #EAECF0",
                bgcolor: "white",
                overflowWrap: "anywhere",
                "& img": { maxWidth: "100%", height: "auto" },
                "& table": { maxWidth: "100%" },
                "& pre": { whiteSpace: "pre-wrap" },
              }}
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          )}
        </>
      )}
    </Box>
  );
}

OfficialLetterEditor.propTypes = {
  module: PropTypes.string.isRequired,
  applicationHeaderId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  documents: PropTypes.array,
  subject: PropTypes.string,
  title: PropTypes.string.isRequired,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};
