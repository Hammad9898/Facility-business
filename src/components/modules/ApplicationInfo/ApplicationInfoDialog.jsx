import { Box, Button, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import React ,{ useState} from "react";
import { Col } from "reactstrap";
import UIDialog from "../../elements/Dialog/index";
import ApplicationInfo from "../ModalInsideModule/ApplicationInfo";
import Document from "../ModalInsideModule/Document";
import Workflow from "../ModalInsideModule/Workflow";

export default function ApplicationInfoDialog({
  open,
  setOpen,
  refetch = () => {},
  subtitle,
  date,
  formId,
  canTakeAction = false,
}) {
   const [hideScrollbar, setHideScrollbar] = useState(false);
  const [isWorkflowSubmitting, setIsWorkflowSubmitting] = useState(false);
  const workflowRef = React.useRef(null);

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

  const handleNext = async () => {
    if (value < 2) {
      setValue(value + 1);
      return;
    }
    if (value === 2) {
      const submitted = await workflowRef.current?.submit();
      if (submitted) {
        setOpen(false);
        await refetch();
      }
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
          {canTakeAction && (
            <Button
              variant="contained"
              className="submit-button"
              onClick={handleNext}
              disabled={isWorkflowSubmitting}
            >
              {value < 2
                ? "Next"
                : isWorkflowSubmitting
                  ? "Submitting..."
                  : "Submit"}
            </Button>
          )}
        </div>
      }
      PaperProps={{
        style: {
          maxHeight: "90vh", // Limits dialog height to fit viewport
          overflow: "hidden",
        },
      }}
      hideOverflow={hideScrollbar}
    >
      <Col lg={12}>
        <Box sx={{ borderBottom: 1, borderColor: "divider"}}>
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
            <Tab className="tabs" label="Workflow" {...a11yProps(2)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          <ApplicationInfo onToggleScrollbar={setHideScrollbar} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={1}>
          <Document applicationId={formId} />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={2}>
          <Workflow
            ref={workflowRef}
            readOnly={!canTakeAction}
            allocationProposalId={formId}
            showAllocation
            showNoteSheet
            showNoteSheetItems
            onSubmittingChange={setIsWorkflowSubmitting}
          />
        </CustomTabPanel>
      </Col>
    </UIDialog>
  );
}

ApplicationInfoDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  setOpen: PropTypes.func.isRequired,
  refetch: PropTypes.func,
  subtitle: PropTypes.string,
  date: PropTypes.string,
  formId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  canTakeAction: PropTypes.bool,
};
