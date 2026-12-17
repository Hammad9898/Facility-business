import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { Col, Row } from "reactstrap";
import "./index.css";
import { useTheme } from "../../../../context/theme";
const GeneralNotices = () => {
  const { themeMode } = useTheme();
  return (
    <Row>
      <Col lg={12} className="mt-3">
        <Editor
          toolbarClassName={themeMode === "dark" ? "editor-toolbar-dark" : "editor-toolbar-light" }
          wrapperClassName="editor-wrapper"
          editorClassName="editor-main"
          wrapperStyle={{
            border: "1px solid #666666",
            borderRadius: "4px",
          }}
        />
      </Col>
    </Row>
  );
};

export default GeneralNotices;
