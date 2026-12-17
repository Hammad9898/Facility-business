import React from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Badge, Box, Tab, Tabs } from '@mui/material';
import AccordianIcon from "../../../../../assets/images/accordian-icon.svg";
import { Card, IconButton, InputBase, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { useTheme } from '../../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { useState } from 'react';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Container, Row, Col, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from 'prop-types';


const Home = ({ show }) => {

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
                return { color: "#FFA500", backgroundColor: "#FFF5E6" }; // Orange theme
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




    const columns = [
        { field: "ID", headerName: "ID", width: '80', disableColumnMenu: true },
        { field: "Name", headerName: "Name", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Amount", headerName: "Amount", width: "80", sortable: false, disableColumnMenu: true },
        { field: "Fixed", headerName: "Fixed", width: "80", sortable: false, disableColumnMenu: true },
        {
            field: "%Age Amount",
            headerName: "%Age Amount",
            width: 70,
            sortable: false,
            disableColumnMenu: true,
            renderHeader: () => (
                <div
                    style={{
                        textAlign: "center",
                        lineHeight: "1.2",
                        fontWeight: 500,
                        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                    }}
                >
                    %Age <br /> Amount
                </div>
            ),
        },
        {
            field: "Control Account",
            headerName: "Control Account",
            width: 100,
            sortable: false,
            disableColumnMenu: true,
            renderHeader: () => (
                <div
                    style={{
                        textAlign: "center",
                        lineHeight: "1.2",
                        fontWeight: 500,
                        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                    }}
                >
                    Control <br /> Account
                </div>
            ),
        },
        {
            field: "Basic pay",
            headerName: "Basic Pay",
            width: 70,
            sortable: false,
            disableColumnMenu: true,
            renderHeader: () => (
                <div
                    style={{
                        textAlign: "center",
                        lineHeight: "1.2",
                        fontWeight: 500,
                        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
                    }}
                >
                    Basic <br /> Pay
                </div>
            ),
        },
        { field: "Contract", headerName: "Contract", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Qualification", headerName: "Qualification", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Officer", headerName: "Officer", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Employee", headerName: "Employee", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Deduction", headerName: "Deduction", width: "100", sortable: false, disableColumnMenu: true },
        {
            field: "Actions",
            headerName: "Actions",
            Width: "150",
            minWidth: 150,
            flex: 1,
            sortable: false,
            disableColumnMenu: true,
            renderCell: (params) => (
                // <Button variant="contained" endIcon={<ArrowForwardIosIcon />}
                //     onClick={() => toogle()}

                // >
                //     View
                // </Button>
                <>
                    <Box sx={{ display: "flex", gap: 1, border: "none" }}>
                        <IconButton onClick={() => console.log("view clicked", params.row.id)} color="primary">
                            <span className="material-icons">visibility</span>
                        </IconButton>
                        <IconButton onClick={() => console.log("Edit clicked", params.row.id)} color="primary">
                            <span className="material-icons">edit</span>
                        </IconButton>
                        <IconButton onClick={() => console.log("Delete clicked", params.row.id)} color="error">
                            <span className="material-icons">delete</span>
                        </IconButton>
                    </Box>
                </>
            )
        }
    ];

    const rows = [
        {
            id: 1,
            ID: "1001",
            "Name": "Senior Software Engineer (Backend) ",
            "Amount": "1000",
            "Fixed": "Yes",
            "%Age Amount": "10%",
            "Control Account": "Engineering",
            "Basic pay": "5000",
            "Contract": "Yes",
            "Qualification": "Bachelor's",
            "Officer": "John Doe",
            "Employee": "Jane Smith",
            "Deduction": "No",
            "Active": "Yes",
            Actions: "View"
        },
        {
            id: 2,
            ID: "1002",
            "Name": "Senior Software Engineer (Frontend)",
            "Amount": "1000",
            "Fixed": "Yes",
            "%Age Amount": "10%",
            "Control Account": "Engineering",
            "Basic pay": "5000",
            "Contract": "Yes",
            "Qualification": "Bachelor's",
            "Officer": "John Doe",
            "Employee": "Jane Smith",
            "Deduction": "No",
            "Active": "No",
            Actions: "View"
        },
        {
            id: 3,
            ID: "1003",
            "Name": "Senior Software Engineer (Frontend + Backend)",
            "Amount": "1000",
            "Fixed": "Yes",
            "%Age Amount": "10%",
            "Control Account": "Engineering",
            "Basic pay": "5000",
            "Contract": "Yes",
            "Qualification": "Bachelor's",
            "Officer": "John Doe",
            "Employee": "Jane Smith",
            "Deduction": "No",
            "Active": "No",
            Actions: "View"
        },



    ];


    const [role, setRole] = React.useState('');

    const handleChange = (event) => {
        setRole(event.target.value);
    };


    const [modal, setModal] = useState(false);
    const [value, setValue] = React.useState(0);


    const toogle = () => {
        setModal(true);
    }

    const handleChange1 = (event, newValue) => {
        setValue(newValue);
    };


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
                    <div>
                        {show ? (<>
                            <img src={AccordianIcon} alt="accordain-icon" className='me-3' />
                            <span className='accordain-title  me-4'>Created Allowance</span>
                            <Badge badgeContent={2} color="success"
                                sx={{
                                    "& .MuiBadge-badge": { minWidth: "30px", height: "30px", borderRadius: "50%" }
                                }}
                            >
                            </Badge>
                        </>) : (<>
                            <Box sx={{ fontWeight: "bold", fontSize: "20px", pt: ['15px'], pl: ['10px'] }}>Created Allowance</Box>
                        </>)}
                    </div>
                </AccordionSummary>
                <AccordionDetails>

                    <div>
                        <Col lg={12} >
                            <Row>
                                <Col lg={2} md={6} sm={12}>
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
                                <Col lg={10} md={6} sm={12}>
                                    <Row>
                                        <Col lg={9}>
                                            <Row>
                                                <Col lg={2} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                                    <FormControl sx={{ width: '100%' }}>
                                                        <Select
                                                            value={role}
                                                            onChange={handleChange}
                                                            displayEmpty
                                                            inputProps={{ 'aria-label': 'Without label' }}
                                                            style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                        >
                                                            <MenuItem value="">
                                                                <em>ID</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>1</MenuItem>
                                                            <MenuItem value={20}>2</MenuItem>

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
                                                                <em>Basic Pay</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>A</MenuItem>
                                                            <MenuItem value={20}>B</MenuItem>

                                                        </Select>
                                                    </FormControl>
                                                </Col>

                                                <Col lg={2} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                                    <FormControl sx={{ width: '100%' }}>
                                                        <Select
                                                            value={role}
                                                            onChange={handleChange}
                                                            displayEmpty
                                                            inputProps={{ 'aria-label': 'Without label' }}
                                                            style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                        >
                                                            <MenuItem value="">
                                                                <em>Contract</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>A</MenuItem>
                                                            <MenuItem value={20}>B</MenuItem>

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
                                                                <em>Employee</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>A</MenuItem>
                                                            <MenuItem value={20}>B</MenuItem>

                                                        </Select>
                                                    </FormControl>
                                                </Col>

                                                <Col lg={2} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                                    <FormControl sx={{ width: '100%' }}>
                                                        <Select
                                                            value={role}
                                                            onChange={handleChange}
                                                            displayEmpty
                                                            inputProps={{ 'aria-label': 'Without label' }}
                                                            style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                        >
                                                            <MenuItem value="">
                                                                <em>Fixed</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>A</MenuItem>
                                                            <MenuItem value={20}>B</MenuItem>

                                                        </Select>
                                                    </FormControl>
                                                </Col>

                                            </Row>
                                        </Col>
                                        <Col lg={3} className='mt-lg-0 mt-md-0 mt-3'>
                                            <Button variant="contained" sx={{ pt: ['12px'], pb: ['9px'], width: "100% !important" }} className='request-button' onClick={() => toogle()} style={{ width: "100%" }}>
                                                Add Allowance<span style={{ paddingLeft: "7px", paddingBottom: "2px" }}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="white" />
                                                </svg></span>
                                            </Button>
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
    show: PropTypes.bool
};
Home.defaultProps = {
    show: true
};

export default Home

