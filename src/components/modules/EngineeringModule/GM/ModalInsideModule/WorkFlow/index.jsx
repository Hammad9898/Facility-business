import React, { useEffect } from "react";
import { Row, Col } from "reactstrap";
import "./index.css";
import { Button, TextField, useMediaQuery } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MessageData from "../../../../../elements/NoteSheet/index";
import Timeline from "../../../../../elements/TimeLine/index";
import { useTheme } from "../../../../../../context/theme";

const Workflow = () => {

  const isMobile = useMediaQuery('(max-width: 991px)')

  const { themeMode } = useTheme();

  const TimeLine = [];
  const StaticData  = [];
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <Row className="px-3">
      <Col lg={5} style={{ borderRight: isMobile ? "" : "1px solid #ddd" }} className="py-3">
        <span
          className="workflow-para"
          style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
        >
          Paragraph: 05
        </span>
        <Col lg={12} className="mt-3">
          <TextField
            id="message"
            type="text"
            fullWidth
            size="small"
            multiline
            rows={15}
            placeholder="Type Paragraph to add note..."
            sx={{ marginBottom: "30px" }}
            slotProps={{
              inputLabel: {
                shrink: true,
              },
            }}
          />
        </Col>
        <Row>
          <Col lg={8}>
            <FormControl sx={{ width: "100%" }} size="small">
              <InputLabel id="demo-select-small-label">Select</InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={age}
                label="Age"
                onChange={handleChange}
              >
                <MenuItem value={20}>DM-Deputy Manager</MenuItem>
                <MenuItem value={30}>AM-Assistant Manager</MenuItem>
              </Select>
            </FormControl>
            <span
              className="select-auth mt-2"
              style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
            >
              Select Approval authority
            </span>
          </Col>
          <Col lg={4}>
            <Button variant="contained" className="add-note">
              ADD NOTE
            </Button>
          </Col>
        </Row>
      </Col>
      <Col
        lg={4}
        className="scroll-hidden py-3"
        style={{ borderRight: isMobile ? "" : "1px solid #ddd", height: "70vh" }}
      >
        <div>
          <span
            className="workflow-para"
            style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
          >
            Note Sheet
          </span>
        </div>
        <div className="mt-3">
          {StaticData.map((data, index) => {
            return (
              <MessageData
                key={index}
                ParaTitle={data.ParaTitle}
                MessageTo={data.MessageTo}
                date={data.date}
                description={data.description}
              />
            );
          })}
        </div>
      </Col>

      <Col lg={3} className="scroll-hidden py-3" style={{ height: "70vh" }}>
        <div>
          <span
            className="workflow-para"
            style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
          >
            Timeline
          </span>
        </div>
        <div className="mt-3">
          {TimeLine?.map((data, index) => {
            return (
              <Timeline
                key={index}
                date={data.date}
                name={data.name}
                role={data.role}
                messgae={data.messgae}
                status={data.status}
              />
            );
          })}
        </div>
      </Col>
    </Row>
  );
};

export default Workflow;
