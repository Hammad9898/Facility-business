import React, { useState } from 'react'
import { useTheme } from '../../../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Badge } from '@mui/material';
import './index.css'
import AccordianIcon from "../../../../../../assets/images/accordian-icon.svg";
import { Row, Col, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import { IconButton, InputBase, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Button from '@mui/material/Button';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@mui/material';
import CompanyInfo from '../TabsInsidePayment/CompanyInfo';
import ProductLine from '../TabsInsidePayment/ProductLine';
import Workflow from '../TabsInsidePayment/Workflow';
import Allocation from '../TabsInsidePayment/Allocations';
import Recommendation from '../TabsInsidePayment/Recommendation';
import AttachedDocument from '../TabsInsidePayment/AttachedDocument';
import ShortComingCorespondence from '../TabsInsidePayment/ShortComingCorespondence';
import PossessionOrder from '../TabsInsidePayment/PosessionOrder';
import RequestForDrawing from '../TabsInsidePayment/RequestForDrawing';
import Payment from '../TabsInsidePayment/Payment';

function Home() {
    const [paginationModel, setPaginationModel] = useState({ pageSize: 5, page: 0 });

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



    const columns = [
        { field: "ID", headerName: "ID", width: '120', disableColumnMenu: true },
        { field: "Submission Date", headerName: "Submission Date", width: "160", sortable: false, disableColumnMenu: true },
        { field: "Company Name", headerName: "Company Name", width: "200", sortable: false, disableColumnMenu: true },
        { field: "Application Type", headerName: "Application Type", width: "200", sortable: false, disableColumnMenu: true },
        { field: "Product Line", headerName: "Product Line", width: "200", sortable: false, disableColumnMenu: true },
        {
            field: "Status",
            headerName: "Status",
            width: 200,
            sortable: false,
            disableColumnMenu: true,
            renderCell: (params) => {
                const styles = getStatusStyles(params.value);
                return (
                    <span style={{
                        padding: "5px 10px",
                        borderRadius: "5px",
                        fontWeight: "bold",
                        ...styles
                    }}>
                        {params.value}
                    </span>
                );
            }
        },
        {
            field: "Actions",
            headerName: "Actions",
            flex: 1,
            sortable: false,
            disableColumnMenu: true,
            renderCell: (params) => (
                <Button variant="contained" endIcon={<ArrowForwardIosIcon />}
                    onClick={() => toogle()}

                >
                    View
                </Button>
            )
        }
    ];

    const rows = [
        {
            id: 1,
            ID: "1001",
            "Submission Date": "2024-03-01",
            "Company Name": "Tech Corp",
            "Application Type": "New Registration",
            "Product Line": "Software",
            Status: "Pending",
            Actions: "View"
        },
        {
            id: 2,
            ID: "1002",
            "Submission Date": "2024-03-05",
            "Company Name": "Innovate Ltd",
            "Application Type": "Renewal",
            "Product Line": "Hardware",
            Status: "Pending",
            Actions: "View"
        },

    ];


    return (
        <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
            <CssBaseline />
            <Accordion style={{ borderRadius: "16px", padding: "0px", boxShadow: "none", border: "1px solid rgba(0, 0, 0, 0.1)" }}>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel3-content"
                    id="panel3-header"
                >
                    <div>
                        <img src={AccordianIcon} alt="accordain-icon" className='me-3' />
                        <span className='accordain-title  me-4'>Payment</span>
                        <Badge badgeContent={2} color="success"
                            sx={{
                                "& .MuiBadge-badge": { minWidth: "30px", height: "30px", borderRadius: "50%" }
                            }}
                        >
                        </Badge>
                    </div>
                </AccordionSummary>
                <AccordionDetails>

                    <div>
                        <Col lg={12} >
                            <Row>
                                <Col lg={4} md={6} sm={12}>
                                    <Paper
                                        component="form"
                                        className='search-input'

                                        sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: "100%", backgroundColor: "transparent", border: "1px solid #0000003B", boxShadow: "none", borderRadius: "8px" }}
                                    >

                                        <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
                                            <SearchIcon />
                                        </IconButton>

                                        <InputBase
                                            sx={{ ml: 2, flex: 1 }}
                                            placeholder="Search"
                                            inputProps={{ 'aria-label': 'Search' }}
                                        />

                                    </Paper>

                                </Col>
                                <Col lg={8} md={6} sm={12}>
                                    <Row>
                                        <Col lg={3} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                            <FormControl sx={{ width: '100%' }}>
                                                <Select
                                                    value={role}
                                                    onChange={handleChange}
                                                    displayEmpty
                                                    inputProps={{ 'aria-label': 'Without label' }}
                                                    style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                >
                                                    <MenuItem value="">
                                                        <em>Application Type</em>
                                                    </MenuItem>
                                                    <MenuItem value={10}>Submitted</MenuItem>
                                                    <MenuItem value={10}>pending</MenuItem>

                                                </Select>
                                            </FormControl>
                                        </Col>

                                        <Col lg={3} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                            <FormControl sx={{ width: '100%' }}>
                                                <Select
                                                    value={role}
                                                    onChange={handleChange}
                                                    displayEmpty
                                                    inputProps={{ 'aria-label': 'Without label' }}
                                                    style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                >
                                                    <MenuItem value="">
                                                        <em>Date</em>
                                                    </MenuItem>
                                                    <MenuItem value={10}>Fatima Qazi</MenuItem>
                                                </Select>
                                            </FormControl>

                                        </Col>

                                    </Row>

                                </Col>

                                <Col lg={12} className='p-0 mt-3'>
                                    <Paper sx={{ height: '100%', width: '100%', boxShadow: "none" }}>
                                        <DataGrid
                                            rows={rows}
                                            columns={columns.map(col => ({
                                                ...col,
                                                headerClassName: themeMode === "light" && 'custom-header', // Add custom class to header
                                            }))}
                                            sx={{
                                                borderRadius: "20px", border: 'none', padding: "10px 0px"
                                            }}
                                            disableSelectionOnClick
                                            pagination
                                            paginationModel={paginationModel}
                                            onPaginationModelChange={setPaginationModel}
                                            pageSizeOptions={[5, 10, 25]}
                                        />
                                    </Paper>
                                </Col>
                            </Row>
                        </Col>
                    </div>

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

                        }}
                >
                    <Col lg={12}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }} className="scrollable-tabs" >
                            <Tabs
                                value={value}
                                onChange={handleChange1}
                                aria-label="basic tabs example"
                                variant="scrollable"
                                scrollButtons="auto"
                            >
                                <Tab className='tabs' label="Company Info" {...a11yProps(0)} />
                                <Tab className='tabs' label="Product Line" {...a11yProps(1)} />
                                <Tab className='tabs' label="Allocations" {...a11yProps(2)} />
                                <Tab className='tabs' label="Attached Document" {...a11yProps(3)} />
                                <Tab className='tabs' label="Short Coming Corespondence" {...a11yProps(4)} />
                                <Tab className='tabs' label="Possession Order" {...a11yProps(5)} />
                                <Tab className='tabs' label="Request For Drawing" {...a11yProps(6)} />
                                <Tab className='tabs' label="Recommendation" {...a11yProps(7)} />
                                <Tab className='tabs' label="Payment" {...a11yProps(8)} />
                                <Tab className='tabs' label="workflow" {...a11yProps(9)} />



                            </Tabs>
                        </Box>
                        <CustomTabPanel value={value} index={0}>

                            <CompanyInfo />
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

                            <PossessionOrder />

                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={6}>

                            <RequestForDrawing />

                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={7}>

                            <Recommendation />

                        </CustomTabPanel>
                        <CustomTabPanel value={value} index={8}>

                            <Payment />

                        </CustomTabPanel>

                        <CustomTabPanel value={value} index={9}>

                            <Workflow />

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

export default Home



