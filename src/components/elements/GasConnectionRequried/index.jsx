import React from 'react';
import DataTable from 'react-data-table-component';

function createData(srNo, description, status, attachments) {
    return { srNo, description, status, attachments };
}
import {useTheme} from "../../../context/theme"
import { Checkbox } from '@mui/material';

const rows = [
    createData(1, 
      `a) For Captive Power Generation:
      Gas supply for Self-Power Generation above 500 KW would be provided on an as-and-when-available basis with documentary 
      evidence for efficient use of gas for Power Generation/Co-Generation.  
      For Service Industries, Captive Power Generation would be provided subject to an investment of over Rs. 500 million, duly 
      recommended by Board of Investment (BOL).

      b) For CNG, valid license from Oil & Gas Regulatory Authority (OGRA)`, 
      true, 
      "upload"
    ),
    createData(2, 
        `Authority letter (with NIC copy of authorized person) in favor of your company's officer/employee (preferably technical person) who is fully conversant with documents/ gas burning equipment(s)/ load requirement(s).`, 
        false, 
        "upload"
      ),
    createData(3, 
        `National Identity Card No. (Copy).`, 
        false, 
        "upload"
      ),
];

// Define columns for DataTable
const columns = [
    {
        name: "Sr. No.",
        selector: row => row.srNo,
        width: "16vh"
    },
    {
        name: "Description",
        selector: row => row.description,
        wrap: true, // Allows text wrapping
        width: "117vh"

    },
    {
        name: "Status",
        cell: (row) => (
            <Checkbox
                checked={row.status} // Controlled by row data
                color="primary"
            />
        ),
        center: true,
        width: "14.3vh",
    },
    {
        name: "Attachments",
        selector: row => row.attachments,
        center: true,
        width: "20vh"
    }
    
];

const GasConnectionRequired = () => {
    const { themeMode } = useTheme(); 
    
    const customStyles = {
        headCells: {
            style: {
                backgroundColor: themeMode === "light" ? '#E4E4E4' : "rgb(18, 18, 18)",
                color: themeMode === "light" ? "black" : "white",
                fontSize: "16px",
                borderRight: "1px solid rgba(0, 0, 0, 0.2)", // Adds column separator to header
            },
        },
        rows: {
            style: {
                color: themeMode === "dark" ? "white" : "black",
                backgroundColor: themeMode === "dark" ? "black" : "white",
            },
        },
        cells: {
            style: {
                color: themeMode === "dark" ? "white" : "black",
                backgroundColor: themeMode === "dark" ? "black" : "white",
                padding: "20px",
                borderRight: "1px solid rgba(0, 0, 0, 0.2)", // Adds column separator to each cell
            },
        },
    };
    

    return (
        <div style={{border:'1px solid #0000001F'}}>
            <DataTable
                columns={columns}
                data={rows}
                pagination
                customStyles={customStyles}

            />
        </div>
    );
}

export default GasConnectionRequired;
