import { Box, Typography, useTheme, } from "@mui/material";
import { GridFooterContainer, GridPagination } from "@mui/x-data-grid";
import PropTypes from "prop-types";

export function CustomFooter({ totalCount }) {

  const theme = useTheme();
  const themeMode = theme.palette.mode

  return (
    <GridFooterContainer
      className="dashboard-table-footer"
      sx={{ justifyContent: "space-between" }}
    >
      <Box className="dashboard-table-footer__count" pl={2}>
        <Typography variant="body2" color="textSecondary">
          Total Records:{" "}
          <span style={{ fontWeight: "bold",  color: themeMode === "dark" ? "white": "black" }}>
            { totalCount }
          </span>
        </Typography>
      </Box>
      <GridPagination />
    </GridFooterContainer>
  );
}
CustomFooter.propTypes = {
  totalCount: PropTypes.number.isRequired,
};
