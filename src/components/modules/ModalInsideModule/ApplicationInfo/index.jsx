import {
  Box,
  Card,
  CircularProgress,
  Step,
  StepButton,
  StepLabel,
  Stepper,
} from "@mui/material";
import React, { Suspense } from "react";
import { Col, Container, Row } from "reactstrap";
import AlphabetStepIcon from "./AlphabetStepIcon";
import "./index.css";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { setActiveStep } from "../../../../redux/formSlice";
import { useTheme } from "../../../../context/theme";
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { styled } from '@mui/material/styles';
import useMediaQuery from "@mui/material/useMediaQuery";
import { useRef, useEffect } from "react";
import { IconButton } from "@mui/material";
const BasicInfromationForm = React.lazy(
  () => import("../../../modules/ApplicationStepper/BasicInfromation")
);
const TypeOfActivity = React.lazy(
  () => import("../../../modules/ApplicationStepper/TypeOfActvity")
);

const ProjectCostBreak = React.lazy(
  () => import("../../../modules/ApplicationStepper/ProjectCostBreak")
);
const EmployeementDetails = React.lazy(
  () => import("../../../modules/ApplicationStepper/EmployeementDetails")
);
const UtilityRequirement = React.lazy(
  () => import("../../../modules/ApplicationStepper/UtilityRequirement")
);

const DetailsofCompliance = React.lazy(
  () => import("../../../modules/ApplicationStepper/DetailsofCompliance")
);

const TimeLiineProject = React.lazy(
  () => import("../../../modules/ApplicationStepper/TimeLineProject")
);
const ExportCommitment = React.lazy(
  () => import("../../../modules/ApplicationStepper/ExportCommitment")
);
const SubContractingDetails = React.lazy(
  () => import("../../../modules/ApplicationStepper/SubContractingDetails")
);




import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";

const CustomConnector = styled(StepConnector)(({ theme }) => ({
  [`& .${stepConnectorClasses.line}`]: {
    display: 'none',
  },
}));

const noop = () => {};

const ApplicationInfo = ({ onToggleScrollbar = noop, reviewData }) => {
  const sections = reviewData?.sections || null;

  useEffect(() => {
    onToggleScrollbar(true);

    return () => {
      onToggleScrollbar(false);
    };
  }, [onToggleScrollbar]);

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const isMobile = useMediaQuery("(max-width:771px)");

  const formId = useSelector((state) => state?.form?.formId);

  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const Steps = [
    {
      label: "Basic Information",
      component: <BasicInfromationForm id={formId} sectionData={sections?.basicInformation} />,
    },
    { label: "Type of Activity", component: <TypeOfActivity id={formId} sectionData={sections?.typeOfActivity} /> },
    { label: "Financial Details", component: <ProjectCostBreak id={formId} sectionData={sections?.financialDetails} /> },
    {
      label: "Utility Requirements",
      component: <UtilityRequirement id={formId} sectionData={sections?.utilityRequirements} />,
    },
    {
      label: "Employment Details",
      component: <EmployeementDetails id={formId} sectionData={sections?.employmentDetails} />,
    },
    {
      label: "(EHS) Compliance",
      component: <DetailsofCompliance id={formId} sectionData={sections?.complianceDetails} />,
    },
    { label: "Project Timeline", component: <TimeLiineProject id={formId} sectionData={sections?.projectTimeline} /> },
    { label: "Export Commitment", component: <ExportCommitment id={formId} sectionData={sections?.exportCommitment} /> },
    {
      label: "Subcontracting Details",
      component: <SubContractingDetails id={formId} sectionData={sections?.subContracting} />,
    },
  ];

  const activeStep = useSelector((state) => state?.form?.activeStep);
  const dispatch = useDispatch();

  const handleNext = () => {
    dispatch(setActiveStep(activeStep + 1));
  };

  const handleBack = () => {
    dispatch(setActiveStep(activeStep - 1));
  };

  const handleStep = (step) => {
    dispatch(setActiveStep(step));
  };

  const handleSaveAndExit = () => {
    localStorage.setItem(
      "guestFormProgress",
      JSON.stringify({ step: activeStep })
    );

    alert("Your progress has been saved.");

  };

  return (
    <>
      <div style={{ padding: "0px", margin: "0px", overflowX: "hidden", overflowY: "hidden", height: "57vh", width: "100%" }}>
        <Row>

          {isMobile && (
            <Col
              lg={12}
              className={`stepper-container ${themeMode === "dark" ? "" : "stepperBgcolor"
                }`}
            >
              <Card
                className={`mt-2 stepper-card ${themeMode === "dark"
                  ? "stepper-card_dark_bg"
                  : "stepper-card_light_bg"
                  }`}
                style={{
                  height: "80px",
                  width: "100%",
                  backgroundColor: "gray",
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    pl: "40px",
                    pr: "40px",
                  }}
                >
                  {/* Scrollable wrapper */}
                  <Box
                    ref={scrollRef}
                    sx={{
                      paddingTop: "10px",
                      overflowX: "auto",
                      overflowY: "hidden",
                      whiteSpace: "nowrap",
                      "&::-webkit-scrollbar": { display: "none" },
                    }}
                  >
                    <Stepper activeStep={activeStep} orientation="horizontal" connector={<CustomConnector />}>
                      {Steps?.map((step, index, { props }) => {
                        console.log(props, "props");
                        const propStep = { completed: false };

                        const disableProps = { disabled: false };

                        return (
                          <Step key={index} sx={{ mb: 2 }} >
                            <StepButton
                              onClick={() => handleStep(index)}
                              {...disableProps}
                            >
                              <StepLabel
                                StepIconComponent={(props) => (
                                  <AlphabetStepIcon {...props} />
                                )}
                              >
                                {step.label}
                              </StepLabel >
                            </StepButton>
                          </Step>
                        );
                      })}
                    </Stepper>
                  </Box>
                </Box>

                {/* Left Arrow */}
                <IconButton
                  onClick={() => handleScroll("left")}
                  sx={{
                    position: "absolute",
                    left: 5,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: themeMode === "dark" ? "gray" : "#f6f6f6",
                    zIndex: 2,
                  }}
                >
                  <ArrowBackIos fontSize="small" sx={{ color: "black", padding: "3px" }} />
                </IconButton>

                {/* Right Arrow */}
                <IconButton
                  onClick={() => handleScroll("right")}
                  sx={{
                    position: "absolute",
                    right: 5,
                    top: "50%",
                    transform: "translateY(-50%)",
                    bgcolor: themeMode === "dark" ? "gray" : "#f6f6f6",
                    zIndex: 2,
                  }}
                >
                  <ArrowForwardIos fontSize="small" sx={{ color: "black", padding: "3px" }} />
                </IconButton>
              </Card>
            </Col>
          )}

          {!isMobile && (
            <Col lg={3} md={4} className={`stepper-container ${themeMode === "dark" ? "" : "stepperBgcolor"}`}>
              <Card
                className={`mt-2 stepper-card ${themeMode === "dark" ? "stepper-card_dark_bg" : "stepper-card_light_bg"}`}
                style={{ height: "57vh", overflowY: "auto", width: "100%", }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    paddingLeft: "20px"

                  }}
                >
                  <Stepper activeStep={activeStep} orientation="vertical" connector={<CustomConnector />}>
                    {Steps?.map((step, index, { props }) => {
                      console.log(props, "props");
                      const propStep = { completed: false };

                      const disableProps = { disabled: false };

                      return (
                        <Step key={index} sx={{ mb: 2 }} >
                          <StepButton
                            onClick={() => handleStep(index)}
                            {...disableProps}
                          >
                            <StepLabel
                              StepIconComponent={(props) => (
                                <AlphabetStepIcon {...props} />
                              )}
                            >
                              {step.label}
                            </StepLabel >
                          </StepButton>
                        </Step>
                      );
                    })}
                  </Stepper>
                </Box>
              </Card>
            </Col>
          )}

          <Col lg={9} md={8}  >

            <Card
              className="stepper-data mt-2"
              style={{
                padding: "20px",
                height: isMobile ? "47vh" : "57vh",
                overflowY: "auto",
                backgroundColor: themeMode === "dark" ? "#2F2E2E" : "",

              }}
            >
              <Box sx={{ width: "100%" }}>
                <Suspense
                  fallback={
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "50vh",
                      }}
                    >
                      <CircularProgress size={30} color="primary" />
                    </Box>
                  }
                >
                  {Steps[activeStep]?.component}
                </Suspense>
              </Box>
            </Card>
          </Col>
        </Row>
      </div>

    </>
  );
};
ApplicationInfo.propTypes = {
  onToggleScrollbar: PropTypes.func,
  reviewData: PropTypes.object,
};
export default ApplicationInfo;
