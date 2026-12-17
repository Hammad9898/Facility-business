import React, { useState } from "react";
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'
import FormMetaPill from '../../../../../../elements/FormMetaPill';
import { Box, Button, InputBase } from '@mui/material';
import CustomDatePicker from "../../../../../../elements/DatePicker/index"
import "./index.css"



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
                    <Col lg={6} style={{ display: 'flex', alignItems: 'center', backgroundColor: '', paddingTop: '12px', padding: '0px', paddingLeft: '5px' }}><span style={{ paddingLeft: 'px', fontWeight: "bold", }}>Sub - Contracting Outgoing Gate Pass</span></Col>
                    <Col lg={6} className="formMetaPill-1">
                        <FormMetaPill
                            number="SC-1000133"
                        // date="06 Feb, 2024"
                        />
                    </Col>
                </Row>

                <Row>
                    <Col lg={4} md={4} sm={12}>

                        <TextField
                            id="name"
                            // label={<span>EPZA Registration no:</span>}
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

                    <Col lg={4} md={4} sm={12}>

                        <TextField
                            id="name"
                            // label={<span></span>}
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

                    <Col lg={4} md={4} sm={12}>
           

                    </Col>

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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
                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span>Unit Name</span>}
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

                     <Col lg={4} md={4} sm={12}>
                        <TextField
                            id="name"
                            // label={<span></span>}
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

       

                <Row style={{ padding: "0px 25px 0px 25px" }}>
                    <hr />
                </Row>

         
                <Row className='mb-2 ' style={{ backgroundColor: "", marginLeft: "0px", paddingBottom: '15px' }} ><Col lg={12}>Description of Goods</Col></Row>


                <Row>
                    <Col lg={3}>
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
                    <Col lg={3}>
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
                    <Col lg={3}>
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
                    <Col lg={3}>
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



