import { Col, Row } from "reactstrap";
import TaskManager from "../../../elements/InputSelectField/taskManager";
import StyledTextField from "../../../elements/InputTextField/StyledTextField";
import {useTheme} from '../../../../context/theme'

const InputOutputRatioDetails = ({ control }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  return (
    <Row className="mb-4">
      <span className={` ${ themeMode === "dark" ? "upload-title-dark":"upload-title"} mb-2`}>
        Performa for details of raw materials (Input) & finished goods (Output)
      </span>
      {
        <div className="my-4">
          <Row
            style={{
              display: "flex",
              alignItems: "flex-end",
              flexWrap: "wrap",
            }}
          >
            <Col className="InputOutputRatioDetailsCol">
              <StyledTextField
                minheight={"40px"}
                name={`inputRwMaterailDetailAddModel.estimatedImportValue`}
                label="Estimated Imports value US$ Million"
                control={control}
                type="text"
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white"
                }}

              />
            </Col>

            <Col className="InputOutputRatioDetailsCol">
              <StyledTextField
                minheight={"40px"}
                name={`inputRwMaterailDetailAddModel.estimatedAnnual80Per`}
                label="Estimated annual exports US$ 80%"
                control={control}
                type="number"
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
              />
            </Col>

            <Col className="InputOutputRatioDetailsCol">
              <StyledTextField
                minheight={"40px"}
                name={`inputRwMaterailDetailAddModel.estimatedAnnual20Per`}
                label="Estimated annual exports to tariff areas US$ 20%"
                control={ control }
                type="number"
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white"  }}
              />
            </Col>
            <Col className="InputOutputRatioDetailsCol">
              <StyledTextField
                minheight={"40px"}
                name={`inputRwMaterailDetailAddModel.totalEstimatdAnnualExports`}
                label="Total of Estimated Annual export in US$ Million"
                control={control}
                type="number"
                sx={{backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white"}}
              />
            </Col>
          </Row>
          <Row>

            <Col md={4}>
              <TaskManager
                name="inputRwMaterailDetailAddModel.importRawMaterial" // field name for react-hook-form
                control={control}
                label="Raw Material to the imported with PCT classification and condition and shape"
                placeholder="Add list Item"
                required={true}
                rules={{ required: "This field is required" }}
              />
            </Col>

            <Col md={4}>
              <TaskManager
                name="inputRwMaterailDetailAddModel.porcessingInvoled" // field name for react-hook-form
                control={control}
                label="Processing Involved"
                placeholder="Add list Item"
                required={true}
                rules={{ required: "This field is required" }}
              />
            </Col>

            <Col md={4}>
              <TaskManager
                name="inputRwMaterailDetailAddModel.finalItemProduced" // field name for react-hook-form
                control={control}
                label="Finial Items to be produced with PCT classification"
                placeholder="Add list Item"
                required={true}
                rules={{ required: "This field is required" }}
              />
            </Col>

          </Row>
        </div>
      }
    </Row>
  );
};

export default InputOutputRatioDetails;
