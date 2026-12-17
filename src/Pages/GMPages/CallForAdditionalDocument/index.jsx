import { CssBaseline } from "@mui/material";
import Stack from "@mui/material/Stack";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Col, Container, Row } from "reactstrap";
import ReusableBreadcrumb from "../../../components/elements/breadCrumbs";
import CallForAdditionalDocumentModule from "../../../components/modules/CallforAdditionalDocument";
import { useTheme } from "../../../context/theme";
import "./index.css";
const CallForAdditionalDocument = () => {
  const { themeMode } = useTheme();
  const breadcrumbItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Call for Additional Document" },
  ];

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

  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <CssBaseline />
      <Container className="px-4 py-4">
        <Row>
          <Col lg={12}>
            <Stack spacing={2}>
              <ReusableBreadcrumb items={breadcrumbItems} />
            </Stack>
          </Col>
          <Col lg={12} className="pt-4">
            <h4 className="dasboard-heading mb-3">
              Call for Additional Document
            </h4>
          </Col>
          <Col lg={12}>
            <Col lg={12} className="mt-3">
              <CallForAdditionalDocumentModule show={false} />
            </Col>
          </Col>
        </Row>
      </Container>
    </ThemeProvider>
  );
};

export default CallForAdditionalDocument;
