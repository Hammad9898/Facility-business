import { Box, CircularProgress, Typography } from "@mui/material";

export default function FormStepLoader() {
  return (
    <Box
      sx={{
        minHeight: "50vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography color="text.secondary">
        Loading application information...
      </Typography>
    </Box>
  );
}
