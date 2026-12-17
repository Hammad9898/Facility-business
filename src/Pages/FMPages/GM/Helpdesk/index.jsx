import React from 'react'
import { Container, Row, Col } from 'reactstrap'
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useTheme } from '../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Helpdesk from '../../../../components/modules/FacilityModule/GM/Helpdesk/home'
import DashboardCard from '../../../../components/elements/DashboardCard';

const HelpdeskPage = () => {
    const { themeMode } = useTheme();

    const darkTheme = createTheme({
        palette: {
            mode: "dark",
        },
    });

    const lightTheme = createTheme({
        palette: {
            mode: "light",
        },
    });

    const breadcrumbs = [
        <Link className='breadcrum' underline='none' key="1" color="inherit" href="/FM/GM/dashboard">
            Dashboard
        </Link>,
        <Link className='breadcrum' key="2" color="inherit" href="/FM/GM/Helpdesk" underline='none'>
            Helpdesk
        </Link>
    ];

    const cardData = [
        {
            title: "No. of Complaint",
            value: "100",
            desc: "Out of 100 Total Applications",
            valueColor: "#000",
            descStyle: {
                fontSize: "13px"
            }
        },
        {
            title: "Resolved",
            value: "98",
            desc: "Out of 100 Total Applications",
            valueColor: "#000",
            descStyle: {
                fontSize: "13px"
            }
        },
        {
            title: "Over Due",
            value: "03",
            desc: "Out of 100 Total Applications",
            valueColor: "#000",
            descStyle: {
                fontSize: "13px"
            }
        },
        {
            title: "Pending",
            value: "02",
            desc: "Out of 100 Total Applications",
            valueColor: "#000",
            descStyle: {
                fontSize: "13px"
            }
        },
        {
            title: "On hold",
            value: "01",
            desc: "Out of 100 Total Applications",
            valueColor: "#000",
            descStyle: {
                fontSize: "13px"
            }
        },

    ];


    return (
        <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
            <CssBaseline />
            <Container className='px-4 py-4'>
                <Row>
                    <Col lg={12}>
                        <Stack spacing={2}>
                            <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
                                {breadcrumbs}
                            </Breadcrumbs>
                        </Stack>
                    </Col>
                    <Col lg={12} className='pt-4'>
                        <h4 className='dasboard-heading mb-3'>Helpdesk</h4>
                    </Col>



                    <Col lg={12}>
                        <DashboardCard data={cardData} />
                    </Col>


                    <Col lg={12} className='mt-3'>
                        <Helpdesk expanded={true} />
                    </Col>
                </Row>
            </Container>
        </ThemeProvider>
    )
}

export default HelpdeskPage
