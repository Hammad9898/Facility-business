import {
  createTheme,
  CssBaseline,
  IconButton,
  Paper,
  ThemeProvider,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { Button, Col, Row } from "reactstrap";
import { useTheme } from "../../../../context/theme";
import "./index.css";
import InputTextField from "../../../elements/InputTextField";
import { useForm } from "react-hook-form";
import { Add, Delete } from "@mui/icons-material";
import { Editor } from "react-draft-wysiwyg";
import {
  EditorState,
  ContentState,
  convertFromHTML,
  convertToRaw,
} from "draft-js";
//import draftToHtml from "draftjs-to-html";
import htmlToDraft from "html-to-draftjs";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

const CallForAdditional = () => {
  const initialHtml = `<div style="">
<p><strong>Subject: General Notice – Export Processing Zone (EPZ) Compliance</strong></p>
   <h3>Dear Mr. John Smith,</h3>
   <p>We wish to bring to your attention certain shortcomings identified within the Export Processing Zone (EPZ) under the Investment Promotion Department. These concerns may impact operational efficiency and compliance with established regulations.</p>
   <p>Identified Shortcomings:</p>
    <ol id="doc-list">
    </ol>
   <p>To ensure continued compliance and efficiency, we request that corrective actions be taken at the earliest. Please provide an update on remedial measures by <strong>March&nbsp;25,&nbsp;2025</strong>. Should you require further clarification, do not hesitate to contact us.</p>
   <p>Thank you for your prompt attention to this matter.</p>
   <p>Best regards,<br/>
    Michael Johnson<br/>
    Compliance Officer<br/>
    Investment Promotion Department<br/>
    Email: <a href="mailto:michael.johnson@ipd.gov">michael.johnson@ipd.gov</a> <br/>
    Phone: <a href="tel:+15551234567">+1&nbsp;(555)&nbsp;123-4567</a>
</p>
 </div>
`;
  const { control, getValues, reset } = useForm({
    mode: "onChange",
    defaultValues: {
      documentName: "",
      remarks: "",
    },
  });
//
  const [rows, setRows] = useState([]);

  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });
  const { themeMode } = useTheme();

  const darkTheme = createTheme({
    palette: {
      mode: "dark", // Enables MUI's built-in dark mode
    },
  });

  const lightTheme = createTheme({
    palette: {
      mode: "light", // Default light theme
    },
  });
  const columns = [
    {
      field: "SrNo",
      headerName: "Sr. no.",
      width: 150,
      disableColumnMenu: true,
    },
    {
      field: "docName",
      headerName: "Document Name",
      flex: 1,
      minWidth: 250,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: "remarks",
      headerName: "Remarks",
      flex: 1,
      minWidth: 250,
      sortable: false,
      disableColumnMenu: true,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <IconButton color="error" size="sm" onClick={() => handleDelete(params.row.id)}>
          <Delete fontSize="small" />
        </IconButton>
      ),
    },
  ];

  // 🗑️ Handle delete
  const handleDelete = (id) => {
    const updatedRows = rows.filter((row) => row.id !== id);
    setRows(updatedRows);
  };

  const blocksFromHtml = convertFromHTML(initialHtml);
  const initialContentState = ContentState.createFromBlockArray(
    blocksFromHtml.contentBlocks,
    blocksFromHtml.entityMap
  );
  const [editorState, setEditorState] = useState(
    EditorState.createWithContent(initialContentState)
  );

  useEffect(() => {
    if (rows.length === 0) {
      //

      const noDocHtml = initialHtml.replace(
        /<ol id="doc-list">[\s\S]*?<\/ol>/,
        `<p id="doc-list"><li>No documents added yet</li></p>`
      );
      const blocksFromNoDocHtml = convertFromHTML(noDocHtml);
      const noDocContentState = ContentState.createFromBlockArray(
        blocksFromNoDocHtml.contentBlocks,
        blocksFromNoDocHtml.entityMap
      );
      setEditorState(EditorState.createWithContent(noDocContentState));
      return;
    }
    let listItems = rows
      .map(
        (row) =>
          `<li><strong>${row.docName}</strong> – Remark: ${row.remarks}</li>`
      )
      .join("");

    const updatedHtml = initialHtml.replace(
      /<ol id="doc-list">[\s\S]*?<\/ol>/,
      `<ol id="doc-list">${listItems}</ol>`
    );

    const blocksFromUpdatedHtml = convertFromHTML(updatedHtml);
    const updatedContentState = ContentState.createFromBlockArray(
      blocksFromUpdatedHtml.contentBlocks,
      blocksFromUpdatedHtml.entityMap
    );

    setEditorState(EditorState.createWithContent(updatedContentState));
  }, [rows]);

  const handleAdd = () => {
    const { documentName, remarks } = getValues();
    if (!documentName.trim() || !remarks.trim()) return;

    const newRow = {
      id: rows.length + 1,
      SrNo: rows.length + 1,
      docName: documentName,
      remarks,
    };

    setRows((prev) => [...prev, newRow]);

    // ✅ Convert current editorState → HTML
    const currentHtml = draftToHtml(
      convertToRaw(editorState.getCurrentContent())
    );

    // ✅ Insert new <li> with document + remarks
    const updatedHtml = currentHtml.replace(
      /<ol[^>]*>([\s\S]*?)<\/ol>/,
      (match, inner) => `<ol>${inner}<li>${documentName} – ${remarks}</li></ol>`
    );

    // ✅ Convert updated HTML back → Draft content
    const blocksFromUpdatedHtml = convertFromHTML(updatedHtml);
    const updatedContentState = ContentState.createFromBlockArray(
      blocksFromUpdatedHtml.contentBlocks,
      blocksFromUpdatedHtml.entityMap
    );

    setEditorState(EditorState.createWithContent(updatedContentState));

    // reset input fields
    reset({ documentName: "", remarks: "" });
  };

  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <CssBaseline />
      <Row style={{ padding: "20px" }}>
        <Col lg={12}>
          <Row>

            <Typography variant="h6" gutterBottom fontWeight={"bold"}>
              Call for Documents
            </Typography>
          </Row>

          <Row className="mt-3">

            <Col lg={5} md={6} sm={12} xs={12}>

              <InputTextField
                name="documentName"
                control={control}
                label="Document Name"
                required
                type="text"
                disable={false}
              />

            </Col>

            <Col lg={5} md={6} sm={12} xs={12}>

              <InputTextField
                name="remarks"
                control={control}
                label="Remarks"
                required
                type="text"
                disable={false}
              />

            </Col>

            <Col lg={2} md={3} sm={12} xs={12}>
              <Button className="submit-button mb-4" onClick={handleAdd}>
                <Add />
              </Button>
            </Col>

            <Col lg={12} className="mb-5">
              <Paper
                sx={{
                  height: "100%",
                  width: "100%",
                  borderRadius: "20px",
                  boxShadow: "none",
                }}
              >
                <DataGrid
                  rows={ rows }
                  columns={ columns.map((col) => ({
                    ...col,
                    headerClassName: themeMode === "light" && "custom-header", // Add custom class to header
                  }))}
                  sx={{
                    borderRadius: "20px",
                    "& .MuiDataGrid-cell": {
                      whiteSpace: "normal",
                      wordWrap: "break-word",
                    },
                  }}
                  pagination
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  pageSizeOptions={[5, 10, 25]}
                />

              </Paper>
            </Col>

            <Col lg={12} className="mb-3">

              <Editor
                editorState={ editorState }
                onEditorStateChange={ setEditorState }
                toolbarClassName={ themeMode === "dark" ? "editor-toolbar-dark" : "editor-toolbar-light" }
                wrapperClassName="editor-wrapper"
                editorClassName="editor-main"
                wrapperStyle={{
                  border: "1px solid #666666",
                  borderRadius: "8px",
                }}
              />

            </Col>
          </Row>
        </Col>
      </Row>
    </ThemeProvider>
  );
};

export default CallForAdditional;
