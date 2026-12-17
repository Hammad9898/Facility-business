import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Breadcrumbs, Link as MuiLink, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const ReusableBreadcrumb = ({ items }) => {
  return (

    <Breadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        if (item.href && !isLast) {
          return (
            <MuiLink
              key={item.label}
              component={RouterLink}
              to={item.href}
              underline="none"
              color="inherit"
              className="breadcrum"
            >
              {item.label}
            </MuiLink>
          );
        }
        return (
          <Typography key={item.label} color="text.primary">
            {item.label}
          </Typography>
        );
      })}
    </Breadcrumbs>
  );
};

export default ReusableBreadcrumb;
