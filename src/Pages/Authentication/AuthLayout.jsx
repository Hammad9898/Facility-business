import Card from "@mui/material/Card";
import { Outlet, useLocation } from "react-router-dom";
import { Col, Row } from "reactstrap";
import CoverPage from "./CoverPage";
import "./index.css";
import { Suspense } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import mmcLogo from "../../../src/assets/images/mmc.png";
export default function AuthLayout() {
  const path = useLocation().pathname;
  return (
    <div className="authentication-page">
      <Row style={{ flex: 1, margin: 0 }}>
        <Col lg={6} className="cover-page p-0">
          <CoverPage />
        </Col>
        <Col
          lg={6}
          className="auth-right"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#f9f9f9",
            paddingTop: path.includes("guest-signup") && "300px",
          }}
        >
          <Suspense
            fallback={
              <div style={{ textAlign: "center", padding: "20px" }}>
                <CircularProgress color="primary" size={40} />
              </div>
            }
          >
            <Card
              className="auth-card"
              style={{ width: "100%", maxWidth: 500 }}
            >
              <Outlet />
            </Card>
          </Suspense>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="flex-start"
            marginTop={10}
            gap={1.5}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: "Open Sans",
                fontWeight: 400,
                fontStyle: "normal", // or "italic" if needed
                fontSize: "18px",
                lineHeight: "120%",
                letterSpacing: "-0.02em", // -2% converted to em
                textAlign: "center",
                verticalAlign: "middle",
              }}
            >
              Powered by:
            </Typography>

            <Box
              component="img"
              src={mmcLogo}
              alt="MMC Global"
              height={28}
            />
          </Box>
        </Col>
      </Row>
    </div>
  );
}
