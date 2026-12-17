import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import { Editor } from "react-draft-wysiwyg";
import {
    EditorState,
    ContentState,
} from "draft-js";
// import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
const initialHtml = `
  <div style="">
  <h5>Subject: General Notice – Export Processing Zone (EPZ) Compliance</h5>
    <h3>Dear Mr. John Smith,</h3>
    <p>We wish to bring to your attention certain shortcomings identified within the Export Processing Zone (EPZ) under the Investment Promotion Department. These concerns may impact operational efficiency and compliance with established regulations.</p>
    <p><strong>Identified Shortcomings:</strong></p>
    <ol>
      <li><strong>Delayed Infrastructure Development&nbsp;</strong>– Several construction projects within the EPZ, including road networks and utility connections, are behind schedule, causing inconvenience to investors.</li>
      <li><strong>Inadequate Waste Management&nbsp;</strong>– Improper disposal of industrial waste has been observed, raising environmental and regulatory concerns.</li>
      <li><strong>Permit Processing Delays&nbsp;</strong>– Investors have reported extended wait times for permits and approvals, affecting business operations.</li>
    </ol>
    <p>To ensure continued compliance and efficiency, we request that corrective actions be taken at the earliest. Please provide an update on remedial measures by <strong>March&nbsp;25,&nbsp;2025</strong>. Should you require further clarification, do not hesitate to contact us.</p>
    <p>Thank you for your prompt attention to this matter.</p>
    <p>Best regards,<br/>
    Michael Johnson<br/>
    Compliance Officer<br/>
    Investment Promotion Department<br/>
    Email: michael.johnson@ipd.gov<br/>
    Phone: +1&nbsp;(555)&nbsp;123-4567</p>
  </div>
`;


const ShortComingCorespondence = () => {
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
        <Row style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Col lg={11} className="mt-3 mb-1" style={{ }}>
                <Editor 
                    editorState={editorState}
                    onEditorStateChange={setEditorState}
                    toolbarClassName="editor-toolbar"
                    wrapperClassName="editor-wrapper"
                    editorClassName="editor-main"
                    wrapperStyle={{
                        border: '1px solid #ced4da',
                        borderRadius: '4px',
                        maxHeight: '465px',   // keeps border visible even when empty
                        paddingLeft:'30px',
                        paddingRight: '30px',
                         overflowY: 'auto',       // keeps text away from the border
                    }}
                />
            </Col>
        </Row>
    );
};

export default ShortComingCorespondence;



