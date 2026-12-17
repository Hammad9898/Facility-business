import React from "react";
import { Row, Col } from "reactstrap";
import { TextField, useMediaQuery,Box } from "@mui/material";
import FormMetaPill from "../../../../../elements/FormMetaPill";
import { useTheme } from "@mui/material/styles";

function RequestForm() {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:830px)");
  return (
    <>
      <Row className="mb-1 mt-4 px-3">
        <Row
          className="mb-1 "
          style={{ marginLeft: "1px"}}
        >
          <Col
            lg={6}
            md={4}
            sm={12}
            style={{
              backgroundColor: "",
              paddingTop: "12px",
              padding: "0px",
              paddingLeft: "5px",
            }}
          >
            <span style={{ paddingLeft: "3px", fontWeight: "bold" }}>
              Request Form for Industrial Wastage Auction
            </span>
          </Col>
          <Col
            lg={6}
            md={8}
            sm={12}
            style={{
              padding: 0,
              // width: "50%",
              display: "flex",
              justifyContent: isMobile ? "flex-end" : "flex-end",
              alignItems: isMobile ? "center" : "flex-end",
              backgroundColor: "",
              paddingLeft: isMobile ? "0px" : "10px",
              backgroundColor: "",
            }}
          >
            <FormMetaPill number="SC-1000133" date="06 Feb, 2024" />
          </Col>
        </Row>

        <Row style={{ padding:0 , margin : 0}}>
          <Col lg={4} md={6} sm={12}>
          <Box sx={{paddingTop: {  sm: "10px"} }}>
            <TextField
              id="name"
              // label={<span>Possession Order</span>}
              type="text"
              fullWidth
              size="small"
              defaultValue={"GreenBite Catering Services Pvt. Ltd."}
              sx={{ marginBottom: "30px" }}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />
            </Box>
          </Col>
        </Row>

        <Row style={{ padding:0 , margin : 0}}>
          <Col lg={4} md={6} sm={12}>
            <TextField
              id="name"
              // label={<span>Possession Order</span>}
              type="text"
              fullWidth
              size="small"
              defaultValue={" General Manager – Engineering"}
              sx={{ marginBottom: "30px" }}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
            />
          </Col>
        </Row>

        <Col lg={12} md={12} sm={12}>
          <TextField
            id="name"
            // label={<span>Possession Order</span>}
            type="text"
            fullWidth
            size="small"
            defaultValue={"Request for Disposal of Kitchen Wastage – EPZ Unit "}
            sx={{ marginBottom: "30px" }}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Col>

        <Col lg={12} md={12} sm={12}>
          <TextField
            id="address"
            // label={<span>In Pursuance of Sanction</span>}
            type="text"
            fullWidth
            size="small"
            rows={6}
            multiline
            defaultValue={
              "We are submitting this request for the disposal of accumulated kitchen wastage generated at our Export Processing Zone (EPZ) unit over the past week. The waste primarily includes organic matter such as vegetable peels, expired food ingredients, and non-recyclable packaging.\n\nWe kindly request appropriate waste management action as per environmental and zone regulations. Please advise on the next steps for collection or disposal authorization."
            }
            sx={{ marginBottom: "30px" }}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Col>
      </Row>
    </>
  );
}

export default RequestForm;
