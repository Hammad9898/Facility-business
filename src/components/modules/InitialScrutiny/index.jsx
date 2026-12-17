import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import PropTypes from "prop-types";
import { useTheme } from "../../../context/theme";
import { getColumns } from "../../../utils/getColumns";
import BusinessLogicComponet from "../../elements/businessLogicComponet";
import "./index.css";
import InitialScrutinyDialog from "./InitialScrutinyDialog";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getInitialScrutiny } from "../../../api/dashboard/dashboard";
import { decryptPayload } from "../../../helper/encryptPayload";

const Home = ({ menuId }) => {
  const dispatch = useDispatch();
  const { themeMode } = useTheme();
  const columns = getColumns(InitialScrutinyDialog, dispatch);

  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
  const [row, setRow] = useState([]);

  const { data: response } = useQuery({
    queryKey: [
      "get_initial_scrutiny",
      {
        menuId: menuId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: "",
      },
    ],
    queryFn: getInitialScrutiny,
    keepPreviousData: true,
    refetchOnWindowFocus: true,
    enabled: !!menuId,
  });

  useEffect(() => {
    if (response?.data) {
      const decryptedData = decryptPayload(response.data);
      const items = decryptedData?.data?.data ?? decryptedData?.data ?? [];
      const mapped = (Array.isArray(items) ? items : []).map((item) => ({
        id: item.documentWorkflowDetailId ?? item.applicationId,
        applicationNumber: item.applicationNumber,
        name: item.companyName,
        applicationType: item.applicationType,
        status: item.status ?? item.taskStatus,
        action_User: item.applicationId,
      }));
      setRow({
        data: mapped,
        totalCount: decryptedData?.totalCount ?? decryptedData?.data?.totalRecords ?? 0,
      });
    }
  }, [response]);

  const darkTheme = createTheme({
    palette: {
      mode: "dark",
    },
  });

  const lightTheme = createTheme({
    palette: {
      mode: "light",
    },
  });

  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <CssBaseline />

      <BusinessLogicComponet
        row={row.data}
        columns={columns}
        title={"Initial Scrutiny"}
        paginationModel={paginationModel}
        setPaginationModel={setPaginationModel}
        totalCount={row?.totalCount}
      />

    </ThemeProvider>
  );
};

export default Home;
Home.propTypes = {
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      referenceId: PropTypes.string,
      submissionDate: PropTypes.string,
      companyName: PropTypes.string,
      applicationType: PropTypes.string,
      status: PropTypes.string,
    })
  ),
  menuId: PropTypes.number,
};
