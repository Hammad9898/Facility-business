import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, ContentState } from "draft-js";
// import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { useTheme } from "../../../../context/theme";

const initialHtml = `<div style="">
 <p><strong>Subject: General Notice – Export Processing Zone (EPZ) Compliance</strong></p>
    <h3>Dear Mr. John Smith,</h3>
    <p>We wish to bring to your attention certain shortcomings identified within the Export Processing Zone (EPZ) under the Investment Promotion Department. These concerns may impact operational efficiency and compliance with established regulations.</p>
    <p>Identified Shortcomings:</p>
    <ol>
      <li>Delayed Infrastructure Development&nbsp;– Several construction projects within the EPZ, including road networks and utility connections, are behind schedule, causing inconvenience to investors.</li>
      <li>Inadequate Waste Management&nbsp;– Improper disposal of industrial waste has been observed, raising environmental and regulatory concerns.</li>
      <li>Permit Processing Delays&nbsp;– Investors have reported extended wait times for permits and approvals, affecting business operations.</li>
    </ol>
    <p>To ensure continued compliance and efficiency, we request that corrective actions be taken at the earliest. Please provide an update on remedial measures by <strong>March&nbsp;25,&nbsp;2025</strong>. Should you require further clarification, do not hesitate to contact us.</p>
    <p>Thank you for your prompt attention to this matter.</p>
    <p>Best regards,
    Michael Johnson
    Compliance Officer
    Investment Promotion Department
    Email: <a href="mailto:michael.johnson@ipd.gov">michael.johnson@ipd.gov</a>
    Phone: <a href="tel:+15551234567">+1&nbsp;(555)&nbsp;123-4567</a>
  </div>
`;

const GeneralNoticeCorrespondence = () => {
  const { themeMode } = useTheme();

  // Convert HTML to Draft content blocks
  const blocksFromHtml = htmlToDraft(initialHtml);
  const { contentBlocks, entityMap } = blocksFromHtml;
  const initialContentState = ContentState.createFromBlockArray(
    contentBlocks,
    entityMap
  );

  const [editorState, setEditorState] = useState(
    EditorState.createWithContent(initialContentState)
  );

  return (
    <Row
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Col lg={11} className="mt-3 mb-1" style={{}}>

        <Editor
          editorState={editorState}
          onEditorStateChange={ setEditorState }
          toolbarClassName={themeMode === "dark" ? "editor-toolbar-dark" : "editor-toolbar-light" }
          wrapperClassName="editor-wrapper"
          editorClassName="editor-main"
          wrapperStyle={{
            border: "1px solid #666666",
            borderRadius: "8px",
          }}
        />

      </Col>
    </Row>
  );
};

export default GeneralNoticeCorrespondence;
