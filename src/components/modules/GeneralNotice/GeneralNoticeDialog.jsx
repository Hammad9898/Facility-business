import { Box, Button, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { Col } from "reactstrap";
import UIDialog from "../../elements/Dialog/index";
import ApplicationInfoSection from "../ModalInsideModule/ApplicationInfo";
import GeneralNoticeCorrespondence from "../ModalInsideModule/GeneralNoticeCorrespondence";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import Workflow from "../ModalInsideModule/WorkFlow";

export default function GeneralNoticeDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
}) {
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
    if (value < 4) {
      setValue(value + 1);
      return;
    }
    setOpen(false);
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
          <Button
            variant="contained"
            className="submit-button"
            onClick={handleNext}
          >
            {value < 4 ? "Next" : "Submit"}
          </Button>
        </div>
      }
      PaperProps={{
        style: {
          maxHeight: "90vh", // Limits dialog height to fit viewport
          overflow: "hidden",
        },
      }}
      onToggleScrollbar={setHideScrollbar}
    >
      <Col lg={12}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", position: "sticky", top: 0, backgroundColor: "background.paper", zIndex: 1000 }}>
          <Tabs
            value={value}
            onChange={handleChange1}
            aria-label="basic tabs example"
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab className="tabs" label="Application Info" {...a11yProps(0)} />
            <Tab className="tabs" label="Document" {...a11yProps(1)} />
            <Tab className="tabs" label="Initial Scrutiny" {...a11yProps(2)} />
            <Tab
              className="tabs"
              label="General Correspondence"
              {...a11yProps(3)}
            />
            <Tab className="tabs" label="workflow" {...a11yProps(4)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <ApplicationInfoSection onToggleScrollbar={setHideScrollbar} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <Document />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
          <InitialScrutiny />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={3}>
          <GeneralNoticeCorrespondence />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={4}>
          <Workflow />
        </CustomTabPanel>
      </Col>
    </UIDialog>
  );
}
GeneralNoticeDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
};
