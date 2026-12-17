import React from 'react'
import { Row, Col, Container } from 'reactstrap'
import TextField from '@mui/material/TextField'

function Allocation() {
    return (
        <>
                <div className="px-3 px-lg-5 px-xs-3 pt-0" style={{ maxHeight: "100vh",paddingBottom: "20px" , overflowY: "hidden", overflowX: "hidden" }}>
                    {/* Header Row */}
                    <Row className="py-2 mb-1 pt-4">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p></p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3 text-center">
                            <strong>Type</strong>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3 text-center">
                            <strong>Quantity</strong>
                        </Col>
                    </Row>

                    {/* Row 1 - Land */}
                    <Row className="py-2 mb-1">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Land (Area in Sq. Meters) <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="Sq. Meters"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="1000"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>

                    {/* Row 2 - Built-up Area */}
                    <Row className="py-2 mb-1">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Built-up Area (For Allotment and/or Hiring){" "}
                                <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="-"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="new"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>

                    {/* Row 3 - Power */}
                    <Row className="py-2 mb-1">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Power (in KW) <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="KW"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="2000"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>

                    {/* Row 4 - Water */}
                    <Row className="py-2 mb-1">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Water (Gallons Per Day) <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="Ltr"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="1500"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>

                    {/* Row 5 - Gas */}
                    <Row className="py-2 mb-1">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Gas (CFT Per Day) <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="KG"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="100"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>

                    {/* Row 6 - Services */}
                    <Row className="py-2 mb-3">
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <p>
                                Services (Telephone, Email) <span style={{ color: "red" }}>*</span>
                            </p>
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="-"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                        <Col lg={4} md={4} sm={4} xs={4} className="px-3">
                            <TextField
                                size="small"
                                placeholder="021-2232023"
                                fullWidth
                                inputProps={{ style: { textAlign: "center" } }}
                            />
                        </Col>
                    </Row>
                </div>
      

        </>
    )
}

export default Allocation
