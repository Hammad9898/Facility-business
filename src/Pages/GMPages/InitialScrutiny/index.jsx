import { CssBaseline } from "@mui/material";
import Stack from "@mui/material/Stack";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Col, Container, Row } from "reactstrap";
import ReusableBreadcrumb from "../../../components/elements/breadCrumbs";
import InitialScrutinyModule from "../../../components/modules/InitialScrutiny";
import { useTheme } from "../../../context/theme";
import "./index.css";
const InitialScrutiny = () => {
  const { themeMode } = useTheme();
  const breadcrumbItems = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Initial Scrutiny" },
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
            <h4 className="dasboard-heading mb-3">Initial Scrutiny</h4>
          </Col>
          <Col lg={12}>
            <Col lg={12} className="mt-3">
              <InitialScrutinyModule show={false} />
            </Col>
          </Col>
        </Row>
      </Container>
    </ThemeProvider>
  );
};

export default InitialScrutiny;
