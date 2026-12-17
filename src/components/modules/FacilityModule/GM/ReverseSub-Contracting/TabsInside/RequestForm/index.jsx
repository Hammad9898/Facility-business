import React, { useState } from "react";
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'
import FormMetaPill from '../../../../../../elements/FormMetaPill';
import { Box, Button, InputBase } from '@mui/material';
import CustomDatePicker from "../../../../../../elements/DatePicker/index"
import './index.css'

function RequestForm() {
    const [fileName, setFileName] = useState("");
    const [date, setDate] = useState(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    };


    return (
        <>
            <Row className='mb-1 mt-4 px-3' style={{}}>

                <Row className='mb-1 ' style={{ backgroundColor: "", marginLeft: "1px", paddingBottom: '30px' }} >
                    <Col lg={6} style={{ display: 'flex', alignItems: 'center', backgroundColor: '', paddingTop: '12px', padding: '0px', paddingLeft: '5px' }}><span style={{ paddingLeft: 'px', fontWeight: "bold", }}>Reverse Sub Contracting Incoming Gate Pass Request</span></Col>
                    <Col lg={6} className="formMetaPill-1">
                        <FormMetaPill
                            number="SC-1000133"
                        // date="06 Feb, 2024"
                        />
                    </Col>
                </Row>

                <Row>
                    <Col lg={4} md={6} sm={12}>

                        <TextField
                            id="name"
                            label={<span>EPZA Registration no:</span>}
                            type="text"
                            fullWidth
                            size="small"
                            defaultValue={""}
                            sx={{ marginBottom: "30px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />

                    </Col>

                    <Col lg={4} md={6} sm={12} className="padding-Class-2">

                        <CustomDatePicker
                            label="Select a date"
                            value={date}
                            onChange={setDate}
                            placeholder="mm/dd/yyyy"
                        />
                    </Col>

                    <Col lg={4} md={6} sm={12}>
                        <TextField
                            id="name"
                            label={<span>Unit Name</span>}
                            type="text"
                            fullWidth
                            size="small"
                            defaultValue={""}
                            sx={{ marginBottom: "30px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />

                    </Col>
                </Row>

                <Row className='mb-2 ' style={{ backgroundColor: "", marginLeft: "0px", paddingBottom: '15px' }} ><Col lg={12}>Custom’s Approval:</Col></Row>
                <Row>
                    <Col lg={4} md={6} sm={12}>

                        <TextField
                            id="name"
                            label={<span>Custom Approval Number</span>}
                            type="text"
                            fullWidth
                            size="small"
                            defaultValue={""}
                            sx={{ marginBottom: "30px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />

                    </Col>

                    <Col lg={4} md={6} sm={12}>

                        <TextField
                            id="name"
                            label={<span>Approval Date</span>}
                            type="text"
                            fullWidth
                            size="small"
                            defaultValue={""}
                            sx={{ marginBottom: "30px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />

                    </Col>

                    <Col lg={4} md={6} sm={12} style={{}}>
                        <Row>
                            <Col lg={9} sm={9} xs={9} style={{ background: '', paddingRight: 0 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        border: '1px solid #c4c4c4',
                                        borderRadius: '4px',
                                        overflow: 'hidden',
                                        background: '#fff',
                                        height: 40,
                                        width: '100%',
                                        mb: 3
                                    }}
                                >
                                    {/* Left side: file name or placeholder */}
                                    <Box sx={{ flex: 1, px: 2, fontSize: 16, color: fileName ? "#333" : "#aaa", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {fileName || "No file chosen"}
                                    </Box>
                                    {/* Right side: blue area with file upload */}
                                    <Box
                                        sx={{
                                            background: '#23408E',
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            width: '50%'

                                        }}
                                    >
                                        <label htmlFor="file-upload" style={{ cursor: 'pointer', width: '100%' }}>
                                            <input
                                                type="file"
                                                id="file-upload"
                                                style={{ display: 'none' }}
                                                onChange={handleFileChange}
                                            />
                                            <Button
                                                variant="contained"
                                                component="span"
                                                fullWidth
                                                sx={{
                                                    background: '#23408E',
                                                    color: '#ffffff',
                                                    fontWeight: 'bold',
                                                    fontSize: 9,
                                                    border: 'none',
                                                    boxShadow: 'none',
                                                    width: 'full'

                                                }}
                                                endIcon={<>
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 17 21" fill="none">
                                                        <path d="M10.3359 0.0429688H2.33594C1.23594 0.0429688 0.345938 0.942969 0.345938 2.04297L0.335938 18.043C0.335938 19.143 1.22594 20.043 2.32594 20.043H14.3359C15.4359 20.043 16.3359 19.143 16.3359 18.043V6.04297L10.3359 0.0429688ZM14.3359 18.043H2.33594V2.04297H9.33594V7.04297H14.3359V18.043ZM4.33594 13.053L5.74594 14.463L7.33594 12.883V17.043H9.33594V12.883L10.9259 14.473L12.3359 13.053L8.34594 9.04297L4.33594 13.053Z" fill="white" />
                                                    </svg>
                                                </>}
                                            >
                                                Upload Doc
                                            </Button>
                                        </label>
                                    </Box>
                                </Box>

                            </Col>

                            <Col lg={3} sm={3} xs={3}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        border: '1px solid #c4c4c4',
                                        borderRadius: '4px',
                                        background: '#fff',
                                        height: 40,
                                        width: '100%',
                                        justifyContent: 'center'
                                    }}

                                >
                                    <Button
                                        sx={{
                                            minWidth: 48, 
                                            padding: 0,
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}

                                    >
                                        <span>

                                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                                                <path d="M21.8799 11.088C22.1839 11.514 22.3359 11.728 22.3359 12.043C22.3359 12.359 22.1839 12.572 21.8799 12.998C20.5139 14.914 17.0249 19.043 12.3359 19.043C7.64594 19.043 4.15794 14.913 2.79194 12.998C2.48794 12.572 2.33594 12.358 2.33594 12.043C2.33594 11.727 2.48794 11.514 2.79194 11.088C4.15794 9.17197 7.64694 5.04297 12.3359 5.04297C17.0259 5.04297 20.5139 9.17297 21.8799 11.088Z" stroke="#23408E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                <path d="M15.3359 12.043C15.3359 11.2473 15.0199 10.4843 14.4573 9.92165C13.8946 9.35904 13.1316 9.04297 12.3359 9.04297C11.5403 9.04297 10.7772 9.35904 10.2146 9.92165C9.65201 10.4843 9.33594 11.2473 9.33594 12.043C9.33594 12.8386 9.65201 13.6017 10.2146 14.1643C10.7772 14.7269 11.5403 15.043 12.3359 15.043C13.1316 15.043 13.8946 14.7269 14.4573 14.1643C15.0199 13.6017 15.3359 12.8386 15.3359 12.043Z" stroke="#23408E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                            </svg>

                                        </span>
                                    </Button>

                                </Box>
                            </Col>

                        </Row>
                    </Col>

                </Row>

                <Row style={{ padding: "0px 25px 0px 25px" }}>
                    <hr />
                </Row>

                <Row>
                    <Col lg={7}>

                        <TextField
                            id="name"
                            type="text"
                            fullWidth
                            size="small"
                            label={<span>
                                Name of Firm/Enterprises in the Tariff Area with which the sub contract has been made
                            </span>}
                            defaultValue={""}
                            sx={{ marginBottom: "30px", marginTop: "15px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />
                    </Col>
                </Row>
                <Row className='mb-2 ' style={{ backgroundColor: "", marginLeft: "0px", paddingBottom: '15px' }} ><Col lg={12}>Material to be Transferred to Zone:</Col></Row>



                <div style={{ width: "100%", overflowX: "auto" }}>
                    <div style={{ minWidth: 600 }}>

                        <Row style={{ paddingBottom: "10px" }}>
                            <Col lg={3} sm={3} xs={3}>
                                Material
                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                Quantity
                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                Unit Value (Foreign Currency)
                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                Total Value (Foreign Currency)
                            </Col>
                        </Row>



                        <Row>
                            <Col lg={3} sm={3} xs={3}>
                                <TextField
                                    id="name"
                                    type="text"
                                    fullWidth
                                    size="small"
                                    defaultValue={""}
                                    sx={{ marginBottom: "30px" }}
                                    slotProps={{
                                        inputLabel: {
                                            shrink: true,
                                        },
                                    }}
                                />

                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                <TextField
                                    id="name"
                                    type="text"
                                    fullWidth
                                    size="small"
                                    defaultValue={""}
                                    sx={{ marginBottom: "30px" }}
                                    slotProps={{
                                        inputLabel: {
                                            shrink: true,
                                        },
                                    }}
                                />

                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                <TextField
                                    id="name"
                                    type="text"
                                    fullWidth
                                    size="small"
                                    defaultValue={""}
                                    sx={{ marginBottom: "30px" }}
                                    slotProps={{
                                        inputLabel: {
                                            shrink: true,
                                        },
                                    }}
                                />

                            </Col>
                            <Col lg={3} sm={3} xs={3}>
                                <TextField
                                    id="name"
                                    type="text"
                                    fullWidth
                                    size="small"
                                    defaultValue={""}
                                    sx={{ marginBottom: "30px" }}
                                    slotProps={{
                                        inputLabel: {
                                            shrink: true,
                                        },
                                    }}
                                />

                            </Col>
                        </Row>

                    </div>
                </div>



                <Row className="mt-xs-sm-35">
                    <Col lg={5}>
                        <TextField
                            id="name"
                            type="text"
                            fullWidth
                            label={<span>Duty Free Imported Material to be Used by Investor</span>}
                            size="small"
                            defaultValue={""}
                            sx={{ marginBottom: "30px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                        />
                    </Col>
                </Row>


            </Row>
            <style>
                {`
    .table-cell {
          font-size: 15px;
       
    }
`}
            </style>
        </>
    )
}

export default RequestForm



