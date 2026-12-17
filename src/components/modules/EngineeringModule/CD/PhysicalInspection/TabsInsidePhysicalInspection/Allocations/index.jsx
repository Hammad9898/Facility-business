import React from 'react'
import { Row, Col } from 'reactstrap'
import TextField from '@mui/material/TextField'

function Allocation() {
    return (
        <>
            <Row className='px-5  pt-4 ' style={{marginBottom:'85px' }} >
                <Col lg={4} className='px-3' style={{ backgroundColor: '' }}>
                    <Row className='py-2 mb-3' style={{  backgroundColor: '' }}>
                        <p></p>
                    </Row>
                    <Row className='py-2 ' style={{  backgroundColor: '' , marginBottom: '14px',marginTop:"15px" }}>
                        <p>Land (Area in Sq. Meters) <span style={{ color: 'red' }}>*</span></p>
                    </Row>
                    <Row className='py-2  ' style={{  backgroundColor: '' , marginBottom: '14px'  }}>
                        <p>Built-up Area (For Allotment and/or Hiring)  <span style={{ color: 'red' }}>*</span></p>
                    </Row>
                    <Row className='py-2 ' style={{  backgroundColor: '' , marginBottom: '12px'  }}>
                        <p>Power (in KW)  <span style={{ color: 'red' }}>*</span></p>
                    </Row>
                    <Row className='py-2 ' style={{  backgroundColor: '' , marginBottom: '12px'  }}>
                        <p>Water (Gallons Per Day)  <span style={{ color: 'red' }}>*</span></p>
                    </Row>
                    <Row className='py-2 ' style={{  backgroundColor: '' , marginBottom: '13px' }}>
                        <p>Gas (CFT Per Day) <span style={{ color: 'red' }}>*</span></p>
                    </Row>
                    <Row className='py-2 ' style={{  backgroundColor: '' , marginBottom: '12px' }}>
                        <p>Services (Telephone, Email)  <span style={{ color: 'red' }}>*</span></p>
                    </Row>

                </Col>

                <Col lg={4} className='px-3' style={{  }}>

                    <Row className='mb-2' style={{ display: 'flex', textAlign: "center" }}><stronge>Type</stronge></Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='Sq. Meters'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>

                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='-'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='KW'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='Ltr'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='KG'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='-'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>


                </Col>

                <Col lg={4} className='px-3' style={{ backgroundColor: '' }}>

                    <Row className='mb-2' style={{ display: 'flex', textAlign: "center" }}><stronge>Quantity</stronge></Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='1000'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>

                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='new'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='2000'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='1500'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='100'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },
                            }}
                             inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>
                    <Row className='' style={{ marginBottom: '5px' }}>
                        <TextField
                            id="message"
                            type="text"
                            fullWidth
                            size="small"
                            placeholder='021-2232023'
                            sx={{ marginBottom: "8px" }}
                            slotProps={{
                                inputLabel: {
                                    shrink: true,
                                },

                                
                            }}
                            inputProps={{ style: { textAlign: 'center' } }}
                        />
                    </Row>


                </Col>

            </Row>


        </>
    )
}

export default Allocation
