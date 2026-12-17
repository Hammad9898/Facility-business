import React, { useState } from "react";
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'
import FileUploader from '../../../../../../elements/fileUpload';
import FormMetaPill from '../../../../../../elements/FormMetaPill';
import MultipleSelect from '../../../../../../elements/MultipleSelect/multipleSelect';

function RequestForm() {
    const [selectedNames, setSelectedNames] = useState([]);
    return (
        <>
            <Row className='mb-1 mt-4 px-5'>

                <Row className='mb-1 ' style={{ backgroundColor: "", marginLeft: "1px" }} >
                    <Col lg={6} style={{ backgroundColor: '', paddingTop: '12px', padding:'0px' ,paddingLeft:'5px'}}><span style={{ paddingLeft: 'px', fontWeight: "bold", }}>Water Connection (Temporary)</span></Col>
                    <Col lg={6} style={{
                        padding: 0,
                        width: '50%', display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', backgroundColor: '', paddingLeft: '10px'
                    }}>
                        <FormMetaPill
                            number="SC-1000133"
                            date="06 Feb, 2024"
                        />
                    </Col>
                </Row>

                <h6 style={{ marginLeft: '10px', paddingBottom: '7px' }}>Particulars of Trainee</h6>
                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="name"
                        label={<span>Name of Applicant</span>}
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
                        id="address"
                        label={<span>Full Address where Connection is required</span>}
                        type='text'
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
                        id="address"
                        label={<span>Postal Address</span>}
                        type='text'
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
                        id="country"
                        label={<span>Number and Area of Plots (Sq mtrs)</span>}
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
                        id="phone"
                        label={<span>Number and Size of Water connection</span>}
                        type='text'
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
                        id="cellno"
                        label={<span>Water Connection Required Purpose</span>}
                        type='text'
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
                        id="email"
                        label={<span>No. & Size Existing Water Conn. within Premises</span>}
                        type="email"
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


                <Col lg={8} md={4} sm={12}>

                    <MultipleSelect
                        label="Any construction carried out on the plot?"
                        options={[
                            { label: "Yes", value: 10 },
                            { label: "No", value: 20 },
                        ]}
                        value={selectedNames}
                        onChange={setSelectedNames}
                        fullWidth={true}
                           slotProps={{
                            inputLabel: {
                                shrink: false,
                            },
                        }}
                    />

                </Col>
                <Col lg={12} md={12} sm={12}>

                    <TextField
                        id="website"
                        label={<span>No. & Size Existing Water Conn. within Premises</span>}
                        type="text"
                        fullWidth
                        size="small"
                        multiline
                        rows={4}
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

            <Row className='px-5  ' style={{ marginBottom: '30px' }} >
                <h6 style={{ marginLeft: '10px' }}>Attachments:</h6>
                <Col lg={6} className=''>
                    <p style={{ paddingLeft: "5px" }}>Status of Applicant – Owner/ Authorized Person</p>
                    <FileUploader />
                </Col>

                <Col lg={6} className=''>
                    <p style={{ paddingLeft: "5px" }}>In case of Construction Purpose : 2 attested copies of approved plan</p>
                    <FileUploader />
                </Col>
            </Row>
        </>
    )
}

export default RequestForm
