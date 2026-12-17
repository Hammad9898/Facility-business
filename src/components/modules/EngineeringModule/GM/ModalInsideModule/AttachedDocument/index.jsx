import React from 'react'
import { Row, Col } from 'reactstrap'
// import './index.css';
import { Button, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useState } from 'react';
import { useTheme } from '../../../../../../context/theme';
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import VisibilityIcon from '@mui/icons-material/Visibility';
import PDF from '../../../../../../components/elements/PDF/index';

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

const AttachedDoc = () => {
  const [paginationModel, setPaginationModel] = useState({ pageSize: 5, page: 0 });
  const [selectedPdfUrl, setSelectedPdfUrl] = useState(null);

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

  const columns = [
    {
      field: "Actions",
      headerName: "Actions",
      width: '150',
      sortable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <Button
          variant="contained"
          endIcon={<VisibilityIcon />}
          onClick={() => setSelectedPdfUrl(params.row.pdfUrl)}
        >
          View
        </Button>
      )
    },
    { field: "ID", headerName: "ID", width: '150', disableColumnMenu: true },
    { field: "Document Type", headerName: "Document Type", width: "277", sortable: false, disableColumnMenu: true },
    { field: "Document Name", headerName: "Document Name", width: "277", sortable: false, disableColumnMenu: true },
    { field: "Remarks", headerName: "Remarks", width: "250", sortable: false, disableColumnMenu: true },

  ];

  const rows = [
    {
      id: 2,
      ID: "234",
      "Document Type": "Business Portfolio",
      "Document Name": "Tech Gear Maintenance",
      Remarks: "All Cleared",
      pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    },
    {
      id: 3,
      ID: "342",
      "Document Type": "Tax Callan",
      "Document Name": "Precision Equipment Services",
      Remarks: "All Cleared",
      pdfUrl: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf"
    },
        {
      id: 4,
      ID: "342",
      "Document Type": "Tax Callan",
      "Document Name": "Precision Equipment Services",
      Remarks: "All Cleared",
      pdfUrl: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf"
    },
        {
      id: 5,
      ID: "342",
      "Document Type": "Tax Callan",
      "Document Name": "Precision Equipment Services",
      Remarks: "All Cleared",
      pdfUrl: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf"
    },
        {
      id: 6,
      ID: "342",
      "Document Type": "Tax Callan",
      "Document Name": "Precision Equipment Services",
      Remarks: "All Cleared",
      pdfUrl: "https://www.adobe.com/support/products/enterprise/knowledgecenter/media/c4611_sample_explain.pdf"
    },

  ];

  const [role, setRole] = React.useState('');

  const handleChange = (event) => {
    setRole(event.target.value);
  };

  const handleClose = () => {
    setSelectedPdfUrl(null);
  };


  return (
    <ThemeProvider theme={themeMode === "dark" ? darkTheme : lightTheme}>
      <CssBaseline />
      <Row>
        <Col lg={12} className='px-5 pb-3'>
          <Row>
            <Col lg={12} className='mt-4'>
              <Paper sx={{ height: '100%', width: '100%', borderRadius: "20px", boxShadow: "none" }}>
                <DataGrid
                  rows={rows}
                  columns={columns.map(col => ({
                    ...col,
                    headerClassName: themeMode === "light" && 'custom-header', // Add custom class to header
                  }))}

                  sx={{
                    borderRadius: "20px",
                    "& .MuiDataGrid-cell": {
                      whiteSpace: "normal",
                      wordWrap: "break-word",
                    },

                  }}
                  pagination
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  pageSizeOptions={[5, 10, 25]}
                />
              </Paper>
            </Col>
          </Row>
        </Col>
      </Row>

      <Dialog
        open={Boolean(selectedPdfUrl)}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        scroll="paper"
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          File Name
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <div style={{ height: '80vh', overflow: 'auto' }}>
          <PDF url={selectedPdfUrl} />
        </div>
      </Dialog>


    </ThemeProvider>
  )
}

export default AttachedDoc