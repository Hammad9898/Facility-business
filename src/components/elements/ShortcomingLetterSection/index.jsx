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
import PropTypes from "prop-types";
import { useEffect, useMemo, useRef, useState } from "react";
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import {
  absolutizeLetterHtmlUrls,
  getInitialScrutinyLetterTemplate,
  toAbsoluteLetterAssetUrl,
} from "../../../api/dashboard/shortcomingLetter";
import "./index.css";

const PLACEHOLDER_PATTERN = /\{\{\s*(\w+)\s*\}\}/;
const MISSING_LIST_PLACEHOLDER =
  /(?:<p>\s*)?\{\{\s*missing_documents_list\s*\}\}(?:\s*<\/p>)?/i;
const FIRST_LIST_PATTERN = /<(ul|ol)\b[^>]*>[\s\S]*?<\/\1>/i;
const PARAGRAPH_PATTERN = /<p\b[^>]*>[\s\S]*?<\/p>/gi;

const stripHtml = (html = "") =>
  String(html).replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();

const insertList = (html, listHtml) => {
  const paragraphs = [...String(html).matchAll(PARAGRAPH_PATTERN)];
  const introduction = paragraphs.find((match) =>
    stripHtml(match[0]).endsWith(":"),
  );

  if (introduction) {
    const end = introduction.index + introduction[0].length;
    return html.slice(0, end) + listHtml + html.slice(end);
  }

  if (paragraphs.length >= 2) {
    const lastParagraph = paragraphs[paragraphs.length - 1];
    return (
      html.slice(0, lastParagraph.index) +
      listHtml +
      html.slice(lastParagraph.index)
    );
  }

  return `${html}${listHtml}`;
};

const applyMissingDocuments = (html, listHtml) => {
  if (MISSING_LIST_PLACEHOLDER.test(html)) {
    return listHtml
      ? html.replace(MISSING_LIST_PLACEHOLDER, () => listHtml)
      : html;
  }
  if (FIRST_LIST_PATTERN.test(html)) {
    return html.replace(FIRST_LIST_PATTERN, () => listHtml);
  }
  return listHtml ? insertList(html, listHtml) : html;
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const locateBodyInRenderedHtml = (renderedHtml, templateBody) => {
  if (renderedHtml.includes(templateBody)) {
    return {
      start: renderedHtml.indexOf(templateBody),
      length: templateBody.length,
      values: {},
    };
  }

  const parts = templateBody.split(PLACEHOLDER_PATTERN);
  if (parts.length < 2) return null;

  const keys = [];
  const pattern = parts
    .map((part, index) => {
      if (index % 2 === 0) return escapeRegExp(part);
      keys.push(part);
      return "([\\s\\S]*?)";
    })
    .join("");

  const match = renderedHtml.match(new RegExp(pattern));
  if (!match) return null;

  const values = {};
  keys.forEach((key, index) => {
    if (!(key in values)) values[key] = match[index + 1];
  });

  return { start: match.index, length: match[0].length, values };
};

const fillPlaceholders = (html, values) =>
  Object.entries(values).reduce(
    (result, [key, replacement]) =>
      result
        .replace(
          new RegExp(`<p>\\s*\\{\\{\\s*${key}\\s*\\}\\}\\s*</p>`, "g"),
          () => replacement,
        )
        .replace(
          new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g"),
          () => replacement,
        ),
    html,
  );

const buildFallbackLetter = (letter, body) => {
  const letterhead = letter?.letterhead || {};
  const logo = toAbsoluteLetterAssetUrl(letterhead.logo);

  return `
    <div style="text-align:center;border-bottom:2px solid #284897;padding-bottom:12px;margin-bottom:16px;">
      ${logo ? `<img src="${logo}" alt="Organization logo" style="height:70px;" />` : ""}
      ${letterhead.orgName ? `<h3 style="margin:8px 0 2px;">${letterhead.orgName}</h3>` : ""}
      ${letterhead.ministry ? `<div>${letterhead.ministry}</div>` : ""}
      ${letterhead.address ? `<div style="font-size:12px;color:#667085;">${letterhead.address}</div>` : ""}
    </div>
    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:16px;">
      <span>${letter?.referenceNumber ? `Ref: ${letter.referenceNumber}` : ""}</span>
      <span>${letter?.date || ""}</span>
    </div>
    ${body}
  `;
};

const buildLivePreview = (letter, editedBody) => {
  const renderedHtml = letter?.renderedHtml || "";
  const templateBody = letter?.body || "";

  if (!renderedHtml || !templateBody) {
    return absolutizeLetterHtmlUrls(buildFallbackLetter(letter, editedBody));
  }

  const located = locateBodyInRenderedHtml(renderedHtml, templateBody);
  if (!located) {
    return absolutizeLetterHtmlUrls(buildFallbackLetter(letter, editedBody));
  }

  const filledBody = fillPlaceholders(editedBody, located.values);
  return absolutizeLetterHtmlUrls(
    renderedHtml.slice(0, located.start) +
      filledBody +
      renderedHtml.slice(located.start + located.length),
  );
};

const editorStateFromHtml = (html = "") => {
  const blocks = convertFromHTML(html || "<p></p>");
  const content = ContentState.createFromBlockArray(
    blocks.contentBlocks,
    blocks.entityMap,
  );
  return EditorState.createWithContent(content);
};

export default function ShortcomingLetterSection({
  applicationId,
  value,
  onChange,
  checklistItems = [],
  missingDocumentsHtml,
  readOnly = false,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [editorState, setEditorState] = useState(() => editorStateFromHtml(value));
  const lastEditorHtml = useRef(value);
  const hasSyncedList = useRef(false);
  const [previewChecklistItems, setPreviewChecklistItems] =
    useState(checklistItems);

  useEffect(() => {
    const debounceTimer = window.setTimeout(() => {
      setPreviewChecklistItems(checklistItems);
    }, 350);

    return () => window.clearTimeout(debounceTimer);
  }, [checklistItems]);

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "initial-scrutiny-letter-template",
      applicationId,
      previewChecklistItems,
    ],
    queryFn: () =>
      getInitialScrutinyLetterTemplate(
        applicationId,
        previewChecklistItems,
      ),
    enabled: Boolean(applicationId) && previewChecklistItems.length > 0,
    select: (response) => response?.data?.data ?? response?.data ?? {},
    retry: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!data?.body || value) return;
    const initialBody = applyMissingDocuments(data.body, missingDocumentsHtml);
    lastEditorHtml.current = initialBody;
    setEditorState(editorStateFromHtml(initialBody));
    onChange(initialBody);
  }, [data, missingDocumentsHtml, onChange, value]);

  useEffect(() => {
    if (!value) return;
    if (!missingDocumentsHtml && !hasSyncedList.current) return;

    const nextValue = applyMissingDocuments(value, missingDocumentsHtml);
    hasSyncedList.current = Boolean(missingDocumentsHtml);
    if (nextValue !== value) {
      lastEditorHtml.current = nextValue;
      setEditorState(editorStateFromHtml(nextValue));
      onChange(nextValue);
    }
  }, [missingDocumentsHtml, onChange, value]);

  useEffect(() => {
    if (value === lastEditorHtml.current) return;
    lastEditorHtml.current = value;
    setEditorState(editorStateFromHtml(value));
  }, [value]);

  const previewHtml = useMemo(
    () => buildLivePreview(data, value),
    [data, value],
  );

  const handleEditorChange = (nextEditorState) => {
    setEditorState(nextEditorState);
    const html = draftToHtml(convertToRaw(nextEditorState.getCurrentContent()));
    lastEditorHtml.current = html;
    onChange(html);
  };

  return (
    <Box className="shortcoming-letter-section">
      <Box className="shortcoming-letter-section__header">
        <Box>
          <Typography className="shortcoming-letter-section__title">
            Official Shortcoming Letter
          </Typography>
          <Typography variant="body2" className="shortcoming-letter-section__subtitle">
            Edit the letter body below. Letterhead, EPZA logo and signature are
            provided by the system.
          </Typography>
        </Box>
        {data?.referenceNumber && (
          <Typography className="shortcoming-letter-section__reference">
            Ref: {data.referenceNumber}
          </Typography>
        )}
      </Box>

      {isLoading && (
        <Box className="shortcoming-letter-section__loading">
          <CircularProgress size={20} />
          <Typography variant="body2">Loading letter template...</Typography>
        </Box>
      )}

      {isError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Letter template could not be loaded. The letter body can still be
          entered manually.
        </Alert>
      )}

      {!isLoading && (
        <>
          <Tabs
            value={activeTab}
            onChange={(_event, nextTab) => setActiveTab(nextTab)}
            className="shortcoming-letter-tabs"
          >
            <Tab label="Edit Letter" />
            <Tab label="Preview Letter" />
          </Tabs>

          {activeTab === 0 && (
            <Box className="shortcoming-letter-editor">
              <Typography component="label" className="shortcoming-letter-editor__label">
                Letter Body <span>*</span>
              </Typography>
              <Editor
                editorState={editorState}
                onEditorStateChange={handleEditorChange}
                readOnly={readOnly}
                toolbarHidden={readOnly}
                toolbarClassName="shortcoming-letter-editor__toolbar"
                wrapperClassName="shortcoming-letter-editor__wrapper"
                editorClassName="shortcoming-letter-editor__body"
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
              />
            </Box>
          )}

          {activeTab === 1 && (
            <Box
              className="shortcoming-letter-preview"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          )}
        </>
      )}
    </Box>
  );
}

ShortcomingLetterSection.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  checklistItems: PropTypes.arrayOf(
    PropTypes.shape({
      checkListDetailId: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]).isRequired,
      isCompliant: PropTypes.bool.isRequired,
      finding: PropTypes.string,
    }),
  ),
  missingDocumentsHtml: PropTypes.string,
  readOnly: PropTypes.bool,
};
