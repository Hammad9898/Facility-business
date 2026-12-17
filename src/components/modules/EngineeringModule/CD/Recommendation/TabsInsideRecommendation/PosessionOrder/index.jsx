import React from 'react'
import { Row, Col } from 'reactstrap'
import { TextField } from '@mui/material'

function InspectionReport() {
  return (
    <div>
          <Row className='mb-5 mt-5 px-5'>
                
                <Col lg={4} md={4} sm={12}>

                    <TextField
                        id="name"
                        label={<span>Possession Order</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={"PO-2024-5678"}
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
                        label={<span>In Pursuance of Sanction</span>}

                        type='text'
                        fullWidth
                        size="small"
                        defaultValue={"SANC-2024-334 issued by EPZA"}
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
                        id="city"
                        label={<span>Authority Allocated</span>}
                        type='text'
                        fullWidth
                        size="small"
                        defaultValue={"EPZA"}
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
                        label={<span>Plot Bearing</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={"Korangi District"}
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
                        label={<span>Sector</span>}

                        type='number'
                        fullWidth
                        size="small"
                        defaultValue={"17"}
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
                        label={<span>Sector no.</span>}
                        type='text'
                        fullWidth
                        size="small"
                        defaultValue={"17-A"}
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
                        label={<span>Phase</span>}
                        type="email"
                        fullWidth
                        size="small"
                         defaultValue={"Korangi District"}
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
                        label={<span>Measure</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={"240 sq. yards"}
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
                        label={<span>Purpose of Construction</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={"Residential - Single Unit"}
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
                        label={<span>Phone</span>}
                        type="text"
                        fullWidth
                        size="small"
                        defaultValue={'0092 310 2234442'}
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
  )
}

export default InspectionReport
