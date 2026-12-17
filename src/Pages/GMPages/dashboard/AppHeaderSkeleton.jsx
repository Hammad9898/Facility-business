import { Box, Skeleton } from "@mui/material";

export default function AppHeaderSkeleton() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        justifyContent: "space-between",
        padding: "12px 16px",
        backgroundColor: "#f5f5f5",
        borderRadius: "8px",
        width: "100%",
      }}
    >
      <Skeleton
        variant="rectangular"
        width="100%"
        height={46}
        sx={{ backgroundColor: "#e0e0e0", borderRadius: "8px" }} />

      <Skeleton
        variant="circular"
        width={24}
        height={24}
        sx={{ backgroundColor: "#e0e0e0" }}
      />
      
    </Box>
  );
}
