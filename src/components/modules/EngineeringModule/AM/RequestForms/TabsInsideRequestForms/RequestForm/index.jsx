import React from 'react'
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'
import FileUploader from '../../../../../../elements/fileUpload';
import FormMetaPill from '../../../../../../elements/FormMetaPill';
import { useState } from 'react'
import dayjs from 'dayjs';
import CustomDatePicker from '../../../../../../elements/DatePicker';

function RequestForm() {
    const [date, setDate] = useState(dayjs());
    return (
        <>
            <Row className='mb-1 mt-4 px-5'>

                <Row className='mb-1 ' style={{ backgroundColor: "", marginLeft: "1px" }} >
                    <Col lg={6} style={{ backgroundColor: '', paddingTop: '12px', padding: '0px', paddingLeft: '5px' }}><span style={{ paddingLeft: 'px', fontWeight: "bold", }}>Firefighting Awareness Training </span></Col>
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
                        label={<span>Name</span>}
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
                        label={<span>Father Name</span>}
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

                    <CustomDatePicker
                        label="Date of Birth"
                        value={date}
                        onChange={setDate}
                        // defaultValue={dayjs('2024-02-06')}
                        placeholder="mm/dd/yyyy"
                    />
                </Col>


                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="country"
                        label={<span>Name of Unit/Organization</span>}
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
                        label={<span>Department/Section</span>}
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
                        label={<span>Designation</span>}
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
                        label={<span>Home Address</span>}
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


                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="website"
                        label={<span>Academic Qualification</span>}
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
                        id="website"
                        label={<span>Technical Qualification</span>}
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
                        id="website"
                        label={<span>CNIC Number</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={''}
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
                        label={<span>Office Telephone Number</span>}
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
                        label={<span>Cell Number</span>}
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
                        label={<span>Residential Telephone Numbern</span>}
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
                        label={<span>Physical Fitness</span>}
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

                    <CustomDatePicker
                        label="Date"
                        value={date}
                        onChange={setDate}
                        placeholder="mm/dd/yyyy"
                    />
                </Col>

            </Row>

            <Row className='px-5  ' style={{ marginBottom: '20px' }} >
                <h6 style={{ marginLeft: '10px' }}>One Recent copy of CNIC/Company Card</h6>
                <Col lg={4} className=''>
                    <FileUploader />
                </Col>
            </Row>
        </>
    )
}

export default RequestForm
