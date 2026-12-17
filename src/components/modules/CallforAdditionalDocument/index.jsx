import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import PropTypes from "prop-types";
import { useTheme } from "../../../context/theme";
import { useType } from "../../../hooks/useType";
import { getColumns } from "../../../utils/getColumns";
import BusinessLogicComponet from "../../elements/businessLogicComponet";
import CallforAdditionalDocumentDialog from "./CallforAdditionalDocumentDialog";
import "./index.css";
import { useDispatch } from "react-redux";

const Home = ({ rows: propRows }) => {
  const dispatch = useDispatch();
  const { themeMode } = useTheme();
  const columns = getColumns(CallforAdditionalDocumentDialog, dispatch, "Call for Add Doc");
  const { groupedData, isLoading } = useType();
  const callForAddDocRows = groupedData.get("call for add doc") || [];

  const rows = propRows || callForAddDocRows;

 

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
      <BusinessLogicComponet
        row={rows}
        columns={columns}
        title={"Call for Additional Document"}
      />
    </ThemeProvider>
  );
};

export default Home;
Home.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      referenceId: PropTypes.string.isRequired,
      submissionDate: PropTypes.string.isRequired,
      companyName: PropTypes.string.isRequired,
      applicationType: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    })
  ),
};
