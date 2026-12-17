import React, { useState } from 'react'
import { useTheme } from '../../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Badge } from '@mui/material';
import AccordianIcon from "../../../../../assets/images/accordian-icon.svg";
import { Row, Col, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import SearchIcon from '@mui/icons-material/Search';
import FormControl from '@mui/material/FormControl';
import Button from '@mui/material/Button';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@mui/material';
import { Card, IconButton, InputBase, Paper } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Closed from '../InsideTabsLeaveAuthorization/Closed';
import Pendingapproval from '../InsideTabsLeaveAuthorization/Pendingapproval';
import Authorized from '../InsideTabsLeaveAuthorization/Authorized';
import AllRequest from '../InsideTabsLeaveAuthorization/AllRequest';


function Home({ show }) {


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

    const getStatusStyles = (status) => {
        switch (status) {
            case "Pending":
                return { color: "#32ADE6", backgroundColor: "#32ADE61A" };
            case "Approved":
                return { color: "#008000", backgroundColor: "#E6FFE6" }; // Green theme
            case "Rejected":
                return { color: "#FF0000", backgroundColor: "#FFE6E6" }; // Red theme
            default:
                return { color: "#000", backgroundColor: "#F6F6F6" }; // Default gray
        }
    };

    function a11yProps(index) {
        return {
            id: `simple-tab-${index}`,
            'aria-controls': `simple-tabpanel-${index}`,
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

    CustomTabPanel.propTypes = {
        children: PropTypes.node,
        index: PropTypes.number.isRequired,
        value: PropTypes.number.isRequired,
    };

    const [value, setValue] = React.useState(0);

    const handleChange1 = (event, newValue) => {
        setValue(newValue);
    };


    const [role, setRole] = React.useState('');
    const [modal, setModal] = useState(false);


    const handleChange = (event) => {
        setRole(event.target.value);
    };

    const toogle = () => {
        setModal(true);
    }




    return (
        <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
            <CssBaseline />
            <Accordion
                style={{ borderRadius: "16px", padding: "0px", boxShadow: "none", border: "1px solid rgba(0, 0, 0, 0.1)" }}
                {...(!show ? { expanded: true } : {})}
            >
                <AccordionSummary
                    expandIcon={show ? <ExpandMoreIcon /> : false}
                    aria-controls="panel3-content"
                    id="panel3-header"
                >

                    <div className='w-100' style={{ backgroundColor: '' }}>
                        {show ? (<>
                            <img src={AccordianIcon} alt="accordain-icon" className='me-3' />
                            <span className='accordain-title  me-4'>Created Leave Authorization
                            </span>
                            <Badge badgeContent={2} color="success"
                                sx={{
                                    "& .MuiBadge-badge": { minWidth: "30px", height: "30px", borderRadius: "50%" }
                                }}
                            >
                            </Badge>
                        </>) : (<>
                            <Row>
                                <Col lg={9}>
                                    <Box sx={{ fontWeight: "bold", fontSize: "20px", pt: ['15px'], pl: ['10px'] }}>Created Leave Authorization
                                    </Box>
                                </Col>
                                <Col lg={3}>
                                    <Button variant="contained" sx={{ pt: ['12px'], pb: ['9px'], width: "100% !important" }} className='request-button' onClick={() => toogle()} style={{ width: "100%" }}>
                                        Add Leave Authorization<span style={{ paddingLeft: "7px", paddingBottom: "2px" }}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="white" />
                                        </svg></span>
                                    </Button>
                                </Col>
                            </Row>
                        </>)}
                    </div>
                </AccordionSummary>
                <AccordionDetails>

                    <Col lg={12}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }} className="scrollable-tabs" >
                            <Tabs
                                value={value}
                                onChange={handleChange1}
                                aria-label="basic tabs example"
                                variant="scrollable"
                                scrollButtons="auto"
                            >
                                <Tab className='tabs' label="Pending Approval" {...a11yProps(0)} />
                                <Tab className='tabs' label="Authorized" {...a11yProps(1)} />
                                <Tab className='tabs' label="Closed" {...a11yProps(2)} />
                                <Tab className='tabs' label="All Request" {...a11yProps(3)} />

                            </Tabs>
                        </Box>
                        <CustomTabPanel value={value} index={0}>

                            <Pendingapproval />

                        </CustomTabPanel>

                        <CustomTabPanel value={value} index={1}>

                           <Authorized/>


                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={2}>

                            <Closed />
                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={3}>

                            <AllRequest />
                        </CustomTabPanel>


                    </Col>


                </AccordionDetails>
            </Accordion>
            <Modal
                isOpen={modal}
                toggle={() => setModal(false)}
                centered
                size='xl'
                backdrop='static'
                contentClassName="profile-modal"
            >
                <ModalHeader toggle={() => setModal(false)} className={themeMode == "light" ? "header-w border-line" : "header-b border-line"}>
                    <h4 className='modal-title' style={{ color: themeMode == "light" ? "#000000" : '#E3E3E3' }} >New Application</h4>
                    <div className='modal-subtitle mt-2' style={{ display: 'flex', alignItems: 'center' }}>
                        <span className='me-3'>New Allotment</span>
                        <div className='hortionzal-line'></div>
                        <span className='ms-3'>12-Mar-2025</span>
                    </div>
                    <IconButton
                        onClick={() => setModal(false)}
                        sx={{ position: "absolute", right: "15px", top: "10px", color: themeMode === "light" ? "black" : "white" }}
                    >
                        <CloseIcon />
                    </IconButton>
                </ModalHeader>
                <ModalBody className={themeMode == "light" ? "body-w p-0" : "body-b p-0"}
                    style={{
                        height: 'calc(90vh - 150px)',
                        overflowY: 'auto',
                        overflowX: "hidden",             // disable horizontal scroll

                    }} >
                    <Col lg={12}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }} className="scrollable-tabs" >
                            <Tabs
                                value={value}
                                onChange={handleChange1}
                                aria-label="basic tabs example"
                                variant="scrollable"
                                scrollButtons="auto"
                            >
                                <Tab className='tabs' label="Request Form" {...a11yProps(0)} />
                                <Tab className='tabs' label="workflow" {...a11yProps(1)} />

                            </Tabs>
                        </Box>
                        <CustomTabPanel value={value} index={0}>

                        </CustomTabPanel>

                        <CustomTabPanel value={value} index={1}>



                        </CustomTabPanel>


                    </Col>
                </ModalBody>
                <ModalFooter>
                    <Col lg={12} style={{ display: "flex", justifyContent: 'end' }}>
                        <Button className='clear-button me-4' >CANCEL</Button>
                        <Button className='request-button'>NEXT</Button>
                    </Col>
                </ModalFooter>
            </Modal>
        </ThemeProvider>
    )
}

Home.propTypes = {
    show: PropTypes.bool.isRequired,
};

Home.defaultProps = {
    show: true
};

export default Home



