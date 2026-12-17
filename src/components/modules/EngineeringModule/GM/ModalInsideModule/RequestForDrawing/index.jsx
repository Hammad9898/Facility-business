import React, { useState } from 'react'
import { Col, Row } from 'reactstrap'
import dayjs from 'dayjs';
import CustomDatePicker from '../../../../../elements/DatePicker/index';
import TextField from '@mui/material/TextField';
import FileUploader from '../../../../../elements/fileUpload/index';

function Recommendation() {
    const [date, setDate] = useState(dayjs());
    return (
        <>
            <Row className='px-5 mt-5' style={{ marginBottom: '30px' }} >
                <Col lg={4} style={{ backgroundColor: '' }}>
                    <TextField
                        id="associate-backing"
                        // label={<span>Description</span>}
                        defaultValue="RD-4572"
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
                <Col lg={4} style={{ backgroundColor: '' }}>
                    <CustomDatePicker
                        label="Select a date"
                        value={date}
                        onChange={setDate}
                        placeholder="mm/dd/yyyy"
                    />
                </Col>

                <Col lg={4} style={{ backgroundColor: '' }}>
                    <TextField
                        id="associate-backing"
                        // label={<span>Description</span>}
                        defaultValue={"Allied Engineering Pvt. Ltd."}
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
            <Row className='px-5 mt-5' style={{ marginBottom: '30px' }} >
                <Col lg={12} style={{ backgroundColor: '' }}>
                    <TextField
                        id="associate-backing"
                        // label={<span>Description</span>}
                        defaultValue={"Layout Drawing for Plot B-12, Industrial Zone – Phase 2"}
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
            <Row className='px-5  ' style={{ marginBottom: '10px' }} >
                <Col lg={12} className=''>

                    <TextField
                        id="associate-backing"
                        label={<span>Description</span>}
                        multiline
                        rows={6}
                        fullWidth
                        defaultValue={"We require the layout and elevation drawing for the new facility being constructed on Plot B-12, Industrial Zone – Phase 2. The drawing should reflect the latest approved site plan and include utility lines, access roads, and any proposed extensions. Please ensure the dimensions and annotations are clearly marked."}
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

            <Row className='px-5  ' style={{ marginBottom: '70px' }} >
                <h6 style={{ marginLeft: '10px' }}>Attachment</h6>
                <Col lg={4} className=''>
                    {/* <FileUploader /> */}
                    <input type="file" name="" id="" />
                </Col>
            </Row>


        </>
    )
}

export default Recommendation
