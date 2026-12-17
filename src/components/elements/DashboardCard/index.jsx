import { Box, useMediaQuery } from "@mui/material";
import Card from "@mui/material/Card";
import Grid2 from "@mui/material/Grid2";
import { cardData } from "../../../lib/CONSTANT";
import "./index.css";
import { useEffect, useState } from "react";
import CardsSkeleton from "./CardsSkeleton";

const DashboardCard = ({role}) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
const isMobile = useMediaQuery("(max-width:550px)");
  if (loading) {
    return <CardsSkeleton />;
  }

  const cardDataFiltered = cardData.filter((card) => card.role.includes(role));
  return (
    <Grid2 container>
      {cardDataFiltered.map(
        ({ title, value, desc, icon, iconBg, cardClass, valueColor }, idx) => (
          <Grid2
            item
            key={idx}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            display="flex"
            justifyContent={isMobile ? "center" : "flex-start"}
          >
            <Box
              style={{ position: "relative", width: "240px", height: "181px" }}
            >
              <Card
                className={`dashboard-card ${cardClass}`}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  height: "100%",
                  position: "relative",
                  width: isMobile ? "75vw" : "228px",
                }}
              >
                <div className="d-flex justify-content-between">
                  <span className="dashboard-title">{title}</span>
                  <div className="img-bg" style={{ backgroundColor: iconBg }}>
                    <img
                      src={icon}
                      alt="icon"
                      style={{ width: "25px", height: "25px" }}
                    />
                  </div>
                </div>

                <div className="my-2">
                  <span
                    className="dashboard-subtitle"
                    style={ valueColor ? { color: valueColor } : {}}
                  >
                    {value}
                  </span>
                </div>

                <div>
                  <span className="dashboard-desc">{desc}</span>
                </div>
              </Card>
            </Box>
          </Grid2>
        )
      )}
    </Grid2>
  );
};

export default DashboardCard;
