import { Box, Button, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { Col } from "reactstrap";
import UIDialog from "../../../../elements/Dialog/index";
import { Position } from "@phuocng/react-pdf-viewer";
const RequestForm = React.lazy(
  () => import("../ModalInsideModule/ElectricalRequestForm/index")
);
const Workflow = React.lazy(
  () => import("../ModalInsideModule/Workflow/index")
);
import { useTheme } from "../../../../../context/theme";

export default function PhysicalInspectionDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
}) {
    const { themeMode } = useTheme();
  const [hideScrollbar, setHideScrollbar] = useState(false);

  function a11yProps(index) {
    return {
      id: `simple-tab-${index}`,
      "aria-controls": `simple-tabpanel-${index}`,
    };
  }

  function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }
  const [value, setValue] = React.useState(0);

  CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
  };

  const handleChange1 = (event, newValue) => {
    setValue(newValue);
  };

  const handleNext = () => {
    if (value < 2) {
      setValue(value + 1);
    }
    if (value === 2) {
      refetch();
      setOpen(false);
    }
  };

  const formattedDate = React.useMemo(() => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short", // “Jul”
      year: "numeric",
    });
  }, [date]);
  return (
    <UIDialog
      isopen={open}
      maxWidth={"lg"}
      onClose={() => {
        setOpen(false);
      }}
      subtitle={subtitle}
      date={formattedDate}
      dialogTitle={"New Application"}
      actions={
        <div className="contact-section">
          <Button
            variant="outlined"
            className="cancel-button"
            onClick={() => {
              setOpen(false);
            }}
          >
            Cancel
          </Button>
        </div>
      }
      PaperProps={{
        style: {
          height: "90vh", // Limits dialog height to fit viewport
          overflow: "hidden",
        },
      }}
      hideOverflow={hideScrollbar ? true : false}
    >
      <Col lg={12}>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            padding: "0px",
            position: "sticky",
            top: 0,
             background: themeMode==="dark" ?"#393939": "#fff ",
            zIndex: 10,
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange1}
            aria-label="basic tabs example"
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab className="tabs" label="Request Forms" {...a11yProps(0)} />
            <Tab className="tabs" label="Workflow" {...a11yProps(1)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <RequestForm />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <Workflow />
        </CustomTabPanel>
      </Col>
    </UIDialog>
  );
}

PhysicalInspectionDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
};
