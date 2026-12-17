import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { Box, Collapse, IconButton, Paper, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { useState } from "react";
import { Col, Row } from "reactstrap";
import { getLOVHsCode, getLOVUOM } from "../../../../api/lov/services";
import { useLovQuery } from "../../../../hooks/useLOVQuerry";
import MultiSelectAutocomplete from "../../../elements/InputMultiSelectField";
import InputSelectField from "../../../elements/InputSelectField";
import TaskManager from "../../../elements/InputSelectField/taskManager";
import InputTextField from "../../../elements/InputTextField";
import NestedInputs from "./NestedInputs";
import {useTheme} from '../../../../context/theme'

const IORDetails = ({
  fields,
  control,
  setValue,
  getValues,
  trigger,
  update,
}) => {

    const theme = useTheme();
  const themeMode = theme.themeMode;

  const [expandedRows, setExpandedRows] = useState({});

  const toggleExpand = (inputIndex) => {
    setExpandedRows((prev) => ({
      ...prev,
      [inputIndex]: !prev[inputIndex],
    }));
  };
{
  /*
  */
}
  const {
    options: hsOptions,
    loading: hsLoading,
    setSearchTerm: sethsSearchTerm,
  } = useLovQuery("get_hs_lov", getLOVHsCode);

  const {
    options: uomOptions,
    loading: uomLoading,
    setSearchTerm: setuomSearchTerm,
  } = useLovQuery("get_nationality_lov", getLOVUOM);

  return (
    <Row className="mb-4">
      <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Input/Output Ratio (IOR) Details</h4>



      <span className={` ${ themeMode === "dark" ? "upload-title-dark":"upload-title"} mb-2`}>
        Performa for details of input/output ratio of raw material and finished
        goods
      </span>

      <div className="my-4">
        {fields.length > 0 ? (
          fields?.map((item, index) => (
            <>
              <Paper
                key={item.id}
                elevation={1}
                sx={{
                  marginBottom: "20px",
                  paddingTop: "10px",
                  paddingBottom: "10px",
                  borderRadius: "4px",
                  overflow: "hidden",
                  backgroundColor: themeMode === "dark" ? "#E5F2FF05": ""
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                  className={"px-2"}
                  onClick={() => toggleExpand(index)}
                >
                  <Typography variant="h6">
                    (IOR) Details {index + 1}
                  </Typography>
                  <Col className="IORDetalsCol2 d-flex align-items-center justify-content-end">
                    <IconButton
                      sx={{ cursor: "pointer" }}
                      className="ms-2"
                      size="small"
                    >
                      {
                      expandedRows[index] ? <ExpandLess /> : <ExpandMore />

                      }
                    </IconButton>
                  </Col>
                </Box>

                <Collapse in={expandedRows[index]}>
                  <Box sx={{ padding: "20px" }}>
                    <Row
                      key={item.id}
                      style={{
                        marginBottom: "20px",
                        paddingTop: "20px",
                        paddingBottom: "20px",
                      }}
                    >
                      <Col md={6}>
                        <Col className="IORDetalsCol mt-2">
                          <MultiSelectAutocomplete
                            disabled={true}
                            name={`iorDetailViewModel[${index}].iorDetailHsCodeBaseModel`}
                            label={"HsCode"}
                            multiple={true}
                            isLoading={hsLoading}
                            control={control}
                            options={hsOptions}
                            onInputChange={(event, value, reason) => {
                              if (reason === "input")
                                sethsSearchTerm(value || "");
                            }}
                          />
                        </Col>

                        <Col className="IORDetalsCol mt-4">
                          <InputSelectField
                            sx={{
                              backgroundColor: "reset",
                              mb: "reset",
                              "& .MuiOutlinedInput-root": {
                                borderRadius: "reset",
                                height: "reset",
                                fontWeight: "reset",
                                fontSize: "reset",
                                color: "reset",
                                px: "reset",
                                "& fieldset": {
                                  borderColor: "reset",
                                },
                                "&:hover fieldset": {
                                  borderColor: "reset",
                                },
                                "&.Mui-focused fieldset": {
                                  borderColor: "reset",
                                },
                              },
                              "& .MuiSelect-select": {
                                padding: "reset !important",
                                height: "reset",
                                display: "reset",
                                alignItems: "reset",
                              },
                            }}
                            disabled={true}
                            name={`iorDetailViewModel[${index}].uomId`}
                            label="UOM"
                            isLoading={uomLoading}
                            control={control}
                            type="text"
                            options={uomOptions}
                            //options={dummyOptions}
                            onInputChange={(event, value, reason) => {
                              if (reason === "input")
                                setuomSearchTerm(value || "");
                            }}
                          />
                        </Col>

                        <Col className="IORDetalsCol mt-5">
                          <InputTextField
                            disabled={true}
                            name={`iorDetailViewModel[${index}].estimateQty`}
                            label="Estimated Quantity"
                            control={control}
                            placeholder="0"
                            type="number"
                          />
                        </Col>
                      </Col>
                      <Col md={6}>
                        <Col md={12}>
                          <TaskManager
                            height="35px"
                            disable={true}
                            name={`iorDetailViewModel[${index}].finishGoods`}
                            control={control}
                            label="Finished goods(Output)"
                            placeholder="Add list Item"
                            required={true}
                            rules={{ required: "This field is required" }}
                          />
                        </Col>
                      </Col>

                      <Col xs={12} className="mt-2">
                        <NestedInputs
                          update={update}
                          trigger={trigger}
                          getValues={getValues}
                          setValue={setValue}
                          control={control}
                          index={index}
                        />
                      </Col>
                    </Row>
                  </Box>
                </Collapse>
              </Paper>
            </>
          ))
        ) : (
          <>
            <span>No IOR details available</span>
          </>
        )}
      </div>
    </Row>
  );
};

IORDetails.propTypes = {
  fields: PropTypes.array.isRequired,
  control: PropTypes.object.isRequired,
  append: PropTypes.func.isRequired,
  remove: PropTypes.func.isRequired,
  errors: PropTypes.object.isRequired,
  setValue: PropTypes.func.isRequired,
  getValues: PropTypes.func.isRequired,
  trigger: PropTypes.func.isRequired,
  update: PropTypes.func.isRequired,
};
export default IORDetails;
