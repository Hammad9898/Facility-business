import React from 'react'
import Accordion from '@mui/material/Accordion';
// import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Badge, Box, Tab, Tabs } from '@mui/material';
// import AccordianIcon from "../../../../../../assets/images/accordian-icon.svg";
import { Card, IconButton, InputBase, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
// import SearchIcon from '@mui/icons-material/Search';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import Select from '@mui/material/Select';
import { useTheme } from '../../../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { useState } from 'react';
// import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Container, Row, Col, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from 'prop-types';


const Home = () => {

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
        { field: "Sr. no.", headerName: "Sr. no.", width: '80', disableColumnMenu: true },
        { field: "Request Date", headerName: "Request Date", width: "120", sortable: false, disableColumnMenu: true },
        { field: "ID", headerName: "ID", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Employee", headerName: "Employee", width: "120", sortable: false, disableColumnMenu: true },
        { field: "Designation", headerName: "Designation", width: "120", sortable: false, disableColumnMenu: true },
        { field: "Requested Leave", headerName: "Requested Leave", width: "150", sortable: false, disableColumnMenu: true },
        { field: "Date Form/To", headerName: "Date Form/To", width: "150", sortable: false, disableColumnMenu: true },
        { field: "No. Days", headerName: "No. Days", width: "100", sortable: false, disableColumnMenu: true },
        { field: "Recommendation By / Date", headerName: "Recommendation By / Date", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Recommendation Leave", headerName: "Recommendation Leave", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Recommendation Date From / To", headerName: "Recommendation Date From / To", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Recommendation No. of Days", headerName: "Recommendation No. of Days", width: "250", sortable: false, disableColumnMenu: true },
             { field: "Approved By / Date", headerName: "Recommendation By / Date", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Approved Leave", headerName: "Recommendation Leave", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Approved Date From / To", headerName: "Recommendation Date From / To", width: "250", sortable: false, disableColumnMenu: true },
        { field: "Approved No. of Days", headerName: "Recommendation No. of Days", width: "250", sortable: false, disableColumnMenu: true },
   
        { field: "Status", headerName: "Status", width: "100", sortable: false, disableColumnMenu: true },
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
            "Sr. no.": 1,
            "Request Date": "2025-05-29",
            ID: "EMP001",
            Employee: "John Doe",
            Designation: "Developer",
            "Requested Leave": "Annual",
            "Date Form/To": "2025-06-01 / 2025-06-05",
            "No. Days": 5,
            "Recommendation By / Date": "Manager / 2025-05-30",
            "Recommendation Leave": "Annual",
            "Recommendation Date From / To": "ABC",
            "Recommendation No. of Days": "xyz",
            "Approved By / Date": "Manager / 2025-05-30",
            "Approved Leave": "Annual",
            "Approved Date From / To": "ABC",
            "Approved No. of Days": "xyz",
            "Status": "No"

        },
        {
            id: 2,
            "Sr. no.": 2,
            "Request Date": "2025-05-27",
            ID: "EMP002",
            Employee: "Jane Smith",
            Designation: "Designer",
            "Requested Leave": "Sick",
            "Date Form/To": "2025-05-28 / 2025-05-30",
            "No. Days": 3,
            "Recommendation By / Date": "Manager / 2025-05-30",
            "Recommendation Leave": "Annual",
            "Recommendation Date From / To": "ABC",
            "Recommendation No. of Days": "xyz",
            "Approved By / Date": "Manager / 2025-05-30",
            "Approved Leave": "Annual",
            "Approved Date From / To": "ABC",
            "Approved No. of Days": "xyz",
            "Status": "No"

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
                style={{ borderRadius: "16px", padding: "0px", boxShadow: "none", border: "1px solid rgba(0, 0, 0, 0.1)", paddingTop: '0px' }}
                expanded
            >
                <AccordionDetails>

                    <div>
                        <Col lg={12} className='p-0 mt-0'>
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



export default Home

