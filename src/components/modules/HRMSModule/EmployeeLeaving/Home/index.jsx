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
        { field: "ID", headerName: "ID", width: '100', disableColumnMenu: true },
        { field: "Employee", headerName: "Employee", width: "150", sortable: false, disableColumnMenu: true },
        { field: "Reason Of Leaving", headerName: "Reason Of Leaving", width: "200", sortable: false, disableColumnMenu: true },
        { field: "Approval Date", headerName: "Approval Date", width: "150", sortable: false, disableColumnMenu: true },
        { field: "W.E. Form", headerName: "W.E. Form", width: "150", sortable: false, disableColumnMenu: true },
        { field: "Remarks", headerName: "Remarks", width: "150", sortable: false, disableColumnMenu: true },
        { field: "Active", headerName: "Active", width: "100", sortable: false, disableColumnMenu: true },

        {
            field: "Actions",
            headerName: "Actions",
            width: "150",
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
                    <Box sx={{ display: "flex", gap: 1, border: "none", pt: 1, }}>
                        <IconButton onClick={() => console.log("view clicked", params.row.id)} color="primary">
                            <span className="material-icons">visibility</span>
                        </IconButton>
                        <IconButton onClick={() => console.log("Edit clicked", params.row.id)} color="primary">
                            <span className="material-icons">edit</span>
                        </IconButton>
                        <IconButton sx={{ backgroundColor: "" }} onClick={() => console.log("Delete clicked", params.row.id)} color="error">
                            <span className="material-icons">delete</span>
                        </IconButton>
                        <IconButton sx={{ backgroundColor: "" }} onClick={() => console.log("Print clicked", params.row.id)} color="primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="" height="20" viewBox="0 0 23 22" fill="none">
                                <path d="M6.66273 17C4.53973 17 3.47773 17 2.72273 16.547C2.23221 16.2554 1.83367 15.8315 1.57273 15.324C1.18073 14.554 1.28573 13.537 1.49773 11.502C1.67373 9.804 1.76173 8.955 2.19573 8.331C2.48073 7.921 2.86573 7.586 3.31673 7.354C4.00373 7 4.89073 7 6.66273 7H15.9547C17.7267 7 18.6137 7 19.3007 7.354C19.7517 7.586 20.1367 7.921 20.4217 8.331C20.8557 8.955 20.9437 9.804 21.1197 11.503C21.3317 13.537 21.4367 14.555 21.0437 15.324C20.7833 15.8313 20.3855 16.2551 19.8957 16.547C19.1387 17 18.0777 17 15.9547 17M16.3087 7V5C16.3087 3.114 16.3087 2.172 15.7227 1.586C15.1367 1 14.1947 1 12.3087 1H10.3087C8.42273 1 7.48073 1 6.89473 1.586C6.30873 2.172 6.30873 3.114 6.30873 5V7" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M13.2985 15H9.31952C8.63452 15 8.29152 15 7.99952 15.109C7.60281 15.2606 7.26954 15.5428 7.05452 15.909C6.88652 16.19 6.80352 16.551 6.63752 17.272C6.37752 18.4 6.24752 18.963 6.33652 19.415C6.45352 20.017 6.82052 20.527 7.33152 20.797C7.71352 21 8.24952 21 9.31952 21H13.2975C14.3675 21 14.9035 21 15.2855 20.797C15.7955 20.527 16.1635 20.017 16.2805 19.415C16.3695 18.963 16.2395 18.4 15.9805 17.272C15.8135 16.552 15.7305 16.19 15.5625 15.91C15.3474 15.5432 15.0137 15.2607 14.6165 15.109C14.3265 15 13.9835 15 13.2975 15M17.3095 11H17.3185" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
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
            Employee: "John Doe",
            "Reason Of Leaving": "Personal Reasons",
            "Approval Date": "2025-03-12",
            "W.E. Form": "Form A",
            Remarks: "Pending review",
            "Active": "Yes",
            Actions: "View"
        },
        {
            id: 2,
            ID: "1002",
            Employee: "John Doe",
            "Reason Of Leaving": "Personal Reasons",
            "Approval Date": "2025-03-12",
            "W.E. Form": "Form A",
            Remarks: "Pending review",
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
                            <span className='accordain-title  me-4'>Created Employee Leaving</span>
                            <Badge badgeContent={2} color="success"
                                sx={{
                                    "& .MuiBadge-badge": { minWidth: "30px", height: "30px", borderRadius: "50%" }
                                }}
                            >
                            </Badge>
                        </>) : (<>
                            <Box sx={{ fontWeight: "bold", fontSize: "20px", pt: ['15px'], pl: ['10px'] }}>Created Employee Leaving</Box>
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
                                                <Col lg={4} md={12} sm={12} className='mt-lg-0 mt-md-0 mt-3'>
                                                    <FormControl sx={{ width: '100%' }}>
                                                        <Select
                                                            value={role}
                                                            onChange={handleChange}
                                                            displayEmpty
                                                            inputProps={{ 'aria-label': 'Without label' }}
                                                            style={{ borderRadius: "8px", backgroundColor: themeMode === "light" && "#F6F6F6" }}

                                                        >
                                                            <MenuItem value="">
                                                                <em>Reason of Leaving</em>
                                                            </MenuItem>
                                                            <MenuItem value={10}>1</MenuItem>
                                                            <MenuItem value={20}>2</MenuItem>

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
                                                                <em>Active</em>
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
                                                Add Employee Leaving<span style={{ paddingLeft: "7px", paddingBottom: "2px" }}><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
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

