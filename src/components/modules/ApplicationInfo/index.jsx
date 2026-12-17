import PropTypes from "prop-types";
import { useType } from "../../../hooks/useType";
import { getColumns } from "../../../utils/getColumns";
import BusinessLogicComponet from "../../elements/businessLogicComponet";
import ApplicationInfoDialog from "./ApplicationInfoDialog";
import "./index.css";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { getApplications } from "../../../api/dashboard/dashboard";
import { decryptPayload } from "../../../helper/encryptPayload";

const Home = ({ rows: propRows, menuId }) => {
  const dispatch = useDispatch();
  const columns = useMemo(
    () => getColumns(ApplicationInfoDialog, dispatch, "application info"),
    [dispatch]
  );

  const { groupedData } = useType();
  const fallbackRows = groupedData.get("application info") || [];
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });
const [row , setRow] = useState([])
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  const {
    data: response,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: [
      "get_agr_slab",
      {
        menuId: menuId,
        pageNo: paginationModel.page,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch,
      },
    ],
    queryFn: getApplications,
    keepPreviousData: true,
    refetchOnWindowFocus: true,

  });

  useEffect(() => {

    if ( response?.data ) {
    //  console.log(response, "decryptedData");
      const decryptedData = decryptPayload(response.data);
      console.log(decryptedData, "decryptedData");
      setRow(decryptedData);
    }

  }, [response]);

  //decryptPayload(response)


  const rows = propRows || fallbackRows;
  return (
    <BusinessLogicComponet
      row={row.data}
      columns={columns}
      title={"Application Info"}
      setPaginationModel={setPaginationModel}
      paginationModel={paginationModel}
      totalCount={row?.totalCount}
    />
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
  themeMode: PropTypes.string.isRequired,
};
