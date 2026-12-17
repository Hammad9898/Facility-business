import { Box, Button, Tab, Tabs } from "@mui/material";
import { useNotifications } from "@toolpad/core";
import PropTypes from "prop-types";
import React, { useRef, useState } from "react";
import { Col } from "reactstrap";
import UIDialog from "../../elements/Dialog/index";
import ApplicationInfoSection from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import InitialScrutiny from "../ModalInsideModule/InitialScrutiny";
import AllotmentTab from "../ModalInsideModule/Allotment";
import Workflow from "../ModalInsideModule/Workflow";

function a11yProps(index) {
  return {
    id: `allotment-tab-${index}`,
    "aria-controls": `allotment-tabpanel-${index}`,
  };
}

function CustomTabPanel({ children, value, index, keepMounted = false, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`allotment-tabpanel-${index}`}
      aria-labelledby={`allotment-tab-${index}`}
      {...other}
    >
      {(keepMounted || value === index) && (
        <Box sx={{ p: 3, display: value === index ? "block" : "none" }}>
          {children}
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  keepMounted: PropTypes.bool,
  value: PropTypes.number.isRequired,
};

const TAB_COUNT = 5;

export default function AllotmentDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  applicationNumber,
  canTakeAction = false,
  menuId,
}) {
  const notifications = useNotifications();
  const [hideScrollbar, setHideScrollbar] = useState(false);
  const [value, setValue] = useState(0);
  const [decision, setDecision] = useState({ isValid: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const allotmentRef = useRef(null);

  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  const submitDecision = async () => {
    if (!decision.isValid) {
      notifications.show("Status, remarks and required officer are mandatory.", {
        severity: "error",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const allotmentSaved = await allotmentRef.current?.submit({
        status: decision.status,
        remarks: decision.remarks,
        targetWorkflowDetailId: decision.targetWorkflowDetailId,
      });
      if (!allotmentSaved) return;
      setOpen(false);
      await refetch();
    } catch {
      // The allotment form mutation displays the API error.
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (value < TAB_COUNT - 1) {
      setValue(value + 1);
      return;
    }
    // Last tab — submit workflow
    void submitDecision();
  };

  const formattedDate = React.useMemo(() => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, [date]);

  return (
    <UIDialog
      isopen={open}
      maxWidth="lg"
      onClose={() => setOpen(false)}
      subtitle={`${applicationNumber || ""}${subtitle ? ` | ${subtitle}` : ""}`}
      date={formattedDate}
      dialogTitle="Allotment"
      actions={
        <div className="contact-section">
          <Button
            variant="outlined"
            className="cancel-button"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          {canTakeAction && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handleNext}
              disabled={
                isSubmitting ||
                (value === TAB_COUNT - 1 && !decision.isValid)
              }
            >
              {value < TAB_COUNT - 1
                ? "Next"
                : isSubmitting
                  ? "Submitting..."
                  : "Submit"}
            </Button>
          )}
        </div>
      }
      PaperProps={{
        style: {
          maxHeight: "90vh",
          overflow: "hidden",
        },
      }}
      hideOverflow={hideScrollbar}
    >
      <Col lg={12}>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            position: "sticky",
            top: 0,
            backgroundColor: "background.paper",
            zIndex: 1000,
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
          >
            <Tab className="tabs" label="Application Info" {...a11yProps(0)} />
            <Tab className="tabs" label="Document" {...a11yProps(1)} />
            <Tab className="tabs" label="Initial Scrutiny" {...a11yProps(2)} />
            <Tab className="tabs" label="Allotment" {...a11yProps(3)} />
            <Tab className="tabs" label="Workflow" {...a11yProps(4)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <ApplicationInfoSection onToggleScrollbar={setHideScrollbar} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <Document applicationId={formId} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
          <InitialScrutiny applicationId={formId} readOnly />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={3} keepMounted>
          <AllotmentTab
            ref={allotmentRef}
            menuId={menuId}
            applicationId={formId}
            readOnly={!canTakeAction}
          />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={4}>
          <Workflow
            readOnly={!canTakeAction}
            applicationId={formId}
            showAllocation={false}
            showNoteSheet
            showNoteSheetItems
            showScrutinyDecision={canTakeAction}
            onDecisionChange={setDecision}
          />
        </CustomTabPanel>
      </Col>
    </UIDialog>
  );
}

AllotmentDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  applicationNumber: PropTypes.string,
  applicantName: PropTypes.string,
  companyName: PropTypes.string,
  canTakeAction: PropTypes.bool,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
