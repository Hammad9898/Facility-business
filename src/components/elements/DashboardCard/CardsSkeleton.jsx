import { Box, Card, Grid2, Skeleton } from "@mui/material";

export default function CardsSkeleton() {
  return (
    <Grid2 container>
      {[1, 2, 3, 4, 5].map((i) => (
        <Grid2 item xs={12} sm={6} md={4} lg={3} key={i}>
          <Box
            style={{ position: "relative", width: "240px", height: "181px" }}
          >
            <Card
              className="dashboard-card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "column",
                height: "100%",
                position: "relative",
              }}
            >
              {/* Title + Icon */}
              <div className="d-flex justify-content-between">
                <Skeleton variant="text" width={120} height={28} />
                <Skeleton
                  variant="circular"
                  width={40}
                  height={40}
                  sx={{ borderRadius: "8px" }}
                />
              </div>

              {/* Value */}
              <div className="my-2">
                <Skeleton variant="text" width={80} height={32} />
              </div>

              {/* Description */}
              <div>
                <Skeleton variant="text" width={150} height={20} />
              </div>
            </Card>
          </Box>
        </Grid2>
      ))}
    </Grid2>
  );
}
