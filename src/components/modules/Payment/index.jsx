import { createTheme, useTheme } from "@mui/material/styles";
import PropTypes from "prop-types";
import { useType } from "../../../hooks/useType";
import { getColumns } from "../../../utils/getColumns";
import BusinessLogicComponet from "../../elements/businessLogicComponet";
import "./index.css";
import PaymentDialog from "./PaymentDialog";
import { useDispatch } from "react-redux";

const Home = ({ rows: propRows }) => {
  const dispatch = useDispatch();
  const { themeMode } = useTheme();
  const columns = getColumns(PaymentDialog, dispatch);
  const { groupedData, isLoading } = useType();
  const paymentRows = groupedData.get("payment") || [];

  const rows = propRows || paymentRows;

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
    <>
      <BusinessLogicComponet row={rows} columns={columns} title={"Payment"} />
    </>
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
