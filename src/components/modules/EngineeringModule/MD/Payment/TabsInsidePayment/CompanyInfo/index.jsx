import { Container, Row, Col } from 'reactstrap'
import React from 'react'
import { Card, Box, Stepper, Step, StepButton, StepLabel, Button } from '@mui/material';
import './index.css';
// import BasicInfromationForm from '../../../../ApplicationStepper/BasicInfromation';
import BasicInfromationForm from '../../../../../ApplicationStepper/BasicInfromation';
import TypeOfActivity from '../../../../../ApplicationStepper/BasicInfromation';



import { setActiveStep } from "../../../../../../../redux/formSlice";
import { useDispatch, useSelector } from "react-redux";
import { Suspense } from 'react';

const ApplicationInfo = () => {
  const Steps = [
    { label: "Basic Information", component: <BasicInfromationForm /> },
    { label: "Type of Activity", component: <TypeOfActivity /> },

  ];

  const activeStep = useSelector((state) => state?.form?.activeStep);
  console.log(activeStep, "mnbvcxcvbn")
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
    localStorage.setItem("guestFormProgress", JSON.stringify({ step: activeStep }));
    alert("Your progress has been saved.");
  };

  return (
    <Container>
      <Row>
        <Col lg={3} className='stepper-container'>
          <Card className="stepper-card mobile-scroller">
            <Box sx={{ width: "100%" }}>
              <Stepper activeStep={activeStep} orientation="vertical">
                {Steps.map((step, index) => (
                  <Step key={index}>
                    <StepButton onClick={() => handleStep(index)}>
                      <StepLabel className="step-label">{step.label}</StepLabel>
                    </StepButton>
                  </Step>
                ))}
              </Stepper>
            </Box>
          </Card>
        </Col>
        <Col lg={9}>
          <Card className="stepper-data mt-3" style={{ overflowY: "auto", height: "80vh" }}>
            <Box sx={{ width: "100%" }}>
              <Suspense fallback={<div>Loading...</div>}>
                {Steps[activeStep].component}
              </Suspense>
            </Box>

            <Box className='my-3'>
              <div className='contact-section'>
                <Button variant="outlined"
                  className='me-4 clear-button'
                  onClick={handleSaveAndExit}
                  disabled={activeStep === 0}
                >Save & EXIT</Button>
                <Button variant="contained" className='submit-button'
                  onClick={handleNext}
                  disabled={activeStep === Steps.length - 1}
                >Next</Button>

              </div>
            </Box>
          </Card>

        </Col>

      </Row>
    </Container>
  )
}

export default ApplicationInfo