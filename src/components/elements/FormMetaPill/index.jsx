import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Divider,
  Stack,
  useMediaQuery,
} from "@mui/material";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import { useTheme } from "@mui/material/styles";

const FormMetaPill = ({ number = "SC-1000133", date }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:830px)");

  return (
    <Box
      sx={{
        display: "inline-flex",
        backgroundColor: "action.hover",
        borderRadius: 2,
        px: 2.5,
        py: 1,
        gap: 1.5,
        alignItems: isMobile ? "center" : "center",
        flexDirection: isMobile ? "column" : "row",
        marginTop: isMobile ? 3 : 0,
        marginBottom: isMobile ? 2 : 0,
        width: isMobile ? "100%" : "auto",
      }}
    >
      {/* Form-number + icon */}
      <Stack
        direction={isMobile ? "column" : "row"}
        alignItems="center"
        spacing={isMobile ? 0 : 1}
      >
        <Typography variant="subtitle2" fontWeight={400} noWrap>
          Form&nbsp;Number:&nbsp;{number}
        </Typography>

        <IconButton size="small" sx={{ color: "text.secondary" }}>
          <OpenInNewRoundedIcon fontSize="small" />
        </IconButton>
      </Stack>
      {date && (
        <>
          {/* Vertical divider */}
          {!isMobile && (
            <Divider orientation="vertical" flexItem />
          )}

          {/* Date stamp */}
          <Typography variant="subtitle2" fontWeight={400} whiteSpace="nowrap">
            Dated:&nbsp;{date}
          </Typography>
        </>
      )}
    </Box>
  );
};
export default FormMetaPill;
