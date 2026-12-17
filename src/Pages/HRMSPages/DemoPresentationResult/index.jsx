import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useTheme } from '../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import DemoPresentationResult from '../../../components/modules/HRMSModule/DemoPresentationResult/Home';
const DemoPresentationResults = () => {
    const { themeMode } = useTheme();

    const darkTheme = createTheme({
        palette: {
            mode: "dark", // Enables MUI's built-in dark mode
        },
    });

    const lightTheme = createTheme({
        palette: {
            mode: "light", // Default light theme
        },
    });


    const breadcrumbs = [
        <Link className='breadcrum' underline='none' key="1" color="inherit" href="/HRMS/dashboard">
            Dashboard
        </Link>,
        <Link
            className='breadcrum'
            key="2"
            color="inherit"
            href="/HRMS/DemoPresentationResult"
            underline='none'

        >
          Demo Presentation Result
        </Link>
    ];
    return (
        <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
            <CssBaseline />
            <Container className='px-4 py-4'>
                <Row>
                    <Col lg={12}>
                        <Stack spacing={2}>
                            <Breadcrumbs
                                separator={<NavigateNextIcon fontSize="small" />}
                                aria-label="breadcrumb"
                            >
                                {breadcrumbs}
                            </Breadcrumbs>
                        </Stack>
                    </Col>
                    <Col lg={12} className='pt-4'>
                        <h4 className='dasboard-heading mb-3'>Demo Presentation Result</h4>
                    </Col>
                    <Col lg={12}>
                        <Col lg={12} className='mt-3'>
                            <DemoPresentationResult show={false} />
                        </Col>
                    </Col>
                </Row>
            </Container>

        </ThemeProvider>
    )
}

export default DemoPresentationResults