//import Cookie from 'js.cookie'
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { Box } from "@mui/material";

const Protected = () => {
  const accessToken = useSelector((state) => state?.auth?.user?.token);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, [accessToken]);

  if (isLoading) {
    return (

      <Box
        display={"flex"}
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <ClipLoader color="rgb(35, 64, 142)" size={60} />
      </Box>
    );
  }

  return accessToken ? <Outlet /> : <Navigate to={"/login"} />;
};

export default Protected;
