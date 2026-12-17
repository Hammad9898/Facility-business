import React from 'react'
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'
import { useState } from 'react'
import dayjs from 'dayjs';
import CustomDatePicker from '../../../../../../elements/DatePicker';

function Serveillance() {
    const [date, setDate] = useState(dayjs());
    return (
        <div>
            <Row className='mb-1 mt-5 px-5'>

                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="name"
                        label={<span>Inspection no</span>}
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

                    <CustomDatePicker
                        label="Date"
                        value={date}
                        onChange={setDate}
                        // defaultValue={dayjs('2024-02-06')}
                        placeholder="mm/dd/yyyy"
                    />
                </Col>


                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="country"
                        label={<span>Inspection Status as per plan</span>}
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
                        label={<span>Inspection Status</span>}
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


            </Row>

            <Row className='px-5  ' style={{ marginBottom: '100px' }} >
                <Col lg={12} className=''>
                    <TextField
                        id="associate-backing"
                        label={<span>Remarks</span>}
                        multiline
                        rows={6}
                        fullWidth
                        size="small"
                        sx={{ marginBottom: "5px" }}
                        slotProps={{
                            inputLabel: {
                                shrink: true,
                            },
                        }}
                    />
                </Col>
            </Row>
        </div>
    )
}

export default Serveillance
