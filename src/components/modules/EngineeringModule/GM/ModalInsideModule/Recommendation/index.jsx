import React, { useState } from 'react'
import { Col, Row } from 'reactstrap'
import dayjs from 'dayjs';
import CustomDatePicker from '../../../../../elements/DatePicker';
import TextField from '@mui/material/TextField';
import FileUploaderWithForm from '../../../../../elements/fileUpload/index';

function Recommendation() {
    const [date, setDate] = useState(dayjs());

    return (
        <>
            <Row className='px-5 mt-5' style={{ marginBottom: '30px' }} >
                <Col lg={4} style={{ backgroundColor: '' }}>
                    <CustomDatePicker
                        label="Select a date"
                        value={date}
                        onChange={setDate}
                        placeholder="mm/dd/yyyy"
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
                <Col lg={12} className=''>

                    {/* <FileUploaderWithForm
                        label="Upload PDF"
                        name="pdfFile"
                        // url={("")}
                        // control={control}
                        accept={{ "application/pdf": [] }}
                    // required
                    /> */}
                    <input type="file" name="" id="" />
                </Col>
            </Row>


        </>
    )
}

export default Recommendation
