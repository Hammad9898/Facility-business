import { Box, Button, Tab, Tabs } from "@mui/material";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { Col } from "reactstrap";
import UIDialog from "../../../../elements/Dialog/index";
import { Position } from "@phuocng/react-pdf-viewer";
const CompanyInfo = React.lazy(
  () => import("../ModalInsideModule/CompanyInfo/index")
);
const ProductLine = React.lazy(
  () => import("../ModalInsideModule/ProductLine/index")
);
const Allocation = React.lazy(
  () => import("../ModalInsideModule/Allocations/index")
);
const AttachedDocument = React.lazy(
  () => import("../ModalInsideModule/AttachedDocument/index")
);
const ShortComingCorespondence = React.lazy(
  () => import("../ModalInsideModule/ShortComingCorespondence/index")
);
const PosessionOrder = React.lazy(
  () => import("../ModalInsideModule/PosessionOrder/index")
);
const RequestForDrawing = React.lazy(
  () => import("../ModalInsideModule/RequestForDrawing/index")
);
const Recommendation = React.lazy(
  () => import("../ModalInsideModule/Recommendation/index")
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
            background: themeMode === "dark" ? "#393939" : "#fff ",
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
            <Tab className="tabs" label="Company Info" {...a11yProps(0)} />
            <Tab className="tabs" label="Product Line" {...a11yProps(1)} />
            <Tab className="tabs" label="Allocations" {...a11yProps(2)} />
            <Tab className="tabs" label="Attached Document" {...a11yProps(3)} />
            <Tab
              className="tabs"
              label="Short coming correspondence"
              {...a11yProps(4)}
            />
            <Tab className="tabs" label="Possession Order" {...a11yProps(5)} />
            <Tab
              className="tabs"
              label="Request For Drawing"
              {...a11yProps(6)}
            />
            <Tab className="tabs" label="Recommendation" {...a11yProps(7)} />
            <Tab className="tabs" label="Workflow" {...a11yProps(8)} />
          </Tabs>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <CompanyInfo onToggleScrollbar={setHideScrollbar} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <ProductLine />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <Allocation />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <AttachedDocument />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={4}>
          <ShortComingCorespondence />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={5}>
          <PosessionOrder />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={6}>
          <RequestForDrawing />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={7}>
          <Recommendation />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={8}>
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
