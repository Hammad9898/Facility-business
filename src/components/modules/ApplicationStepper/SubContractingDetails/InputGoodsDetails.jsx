import { Add } from "@mui/icons-material";
import StyledTextField from "../../../elements/InputTextField/StyledTextField";
import StyledSelectField from "../../../elements/InputSelectField/StyledSelectField";
import { Button, Col, Row } from "reactstrap";
const InputGoodsDetails = ({ fields, control, append, remove }) => {
  return (
    <Row className="mb-4">
      <span className="upload-title mb-2">
        Performa for details of input goods to be used for manufacturing of
        output goods
      </span>
      {
        <div className="my-4">
          {fields.map((item, index) => (
            <Row key={item.id}>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  label="Sr. no."
                  name={`rawMaterialsAndOutputdGoods[${index}].srNo0`}
                  control={control}
                  value={index + 1}
                  type="text"
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  name={`rawMaterialsAndOutputdGoods[${index}].inputGoods`}
                  label="Input Goods"
                  control={control}
                  error={null}
                  type="text"
                  sx={{ backgroundColor: "white" }}
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  name={`rawMaterialsAndOutputdGoods[${index}].hsCodee`}
                  label="HS Code"
                  control={control}
                  error={null}
                  type="text"
                  sx={{ backgroundColor: "white" }}
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledSelectField
                  name={`rawMaterialsAndOutputdGoods[${index}].uomm`}
                  label="UOM"
                  control={control}
                  error={null}
                  type="text"
                  sx={{ backgroundColor: "white" }}
                  options={[{ value: "KEPZ", label: "KEPZ" }]}
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  name={`rawMaterialsAndOutputdGoods[${index}].inputKg`}
                  label="Input Kg"
                  control={control}
                  error={null}
                  type="number"
                  sx={{ backgroundColor: "white" }}
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  name={`rawMaterialsAndOutputdGoods[${index}].wastage`}
                  label="Wastage"
                  control={control}
                  error={null}
                  type="number"
                  sx={{ backgroundColor: "white" }}
                />
              </Col>
              <Col className="InputGoodsDetailsCol">
                <StyledTextField
                  name={`rawMaterialsAndOutputdGoods[${index}].inputwithwastage`}
                  label="Input with Wastage"
                  control={control}
                  error={null}
                  type="number"
                  sx={{ backgroundColor: "white" }}
                />
              </Col>
              <Col className="d-flex align-items-center InputGoodsDetailsCol">
                <Button
                  variant="default"
                  className="add-row"
                  onClick={() =>
                    append({
                      inputGoods: "",
                      hsCodee: "",
                      inputKg: "",
                      wastage: "",
                      inputwithwastage: "",
                    })
                  }
                >
                  ADD ROW
                  <Add sx={{ marginLeft: "5px" }} />
                </Button>
                {index > 0 && (
                  <span
                    onClick={() => remove(index)}
                    style={{
                      marginLeft: "12px",
                      marginTop: "-20px",
                      cursor: "pointer",
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="29"
                      viewBox="0 0 29 25"
                      fill="none"
                    >
                      <path
                        d="M4.79083 28.1667C4.07667 28.1667 3.46361 27.9107 2.95167 27.3988C2.43972 26.8869 2.18375 26.2738 2.18375 25.5596V3.39088H0.5V1.29713H7.75208V0.0258789H18.2479V1.29713H25.5V3.39088H23.8163V25.5596C23.8163 26.276 23.5608 26.8896 23.05 27.4005C22.5392 27.9113 21.9256 28.1667 21.2092 28.1667H4.79083ZM21.7221 3.39088H4.27792V25.5596C4.27792 25.7094 4.32778 25.8323 4.4275 25.9284C4.52722 26.0245 4.64833 26.0725 4.79083 26.0725H21.2092C21.3375 26.0725 21.4551 26.0192 21.5621 25.9125C21.6688 25.8056 21.7221 25.688 21.7221 25.5596V3.39088ZM8.81417 22.6155H10.9079V6.82046H8.81417V22.6155ZM15.0921 22.6155H17.1858V6.82046H15.0921V22.6155Z"
                        fill="#FF3B30"
                      />
                    </svg>
                  </span>
                )}
              </Col>
            </Row>
          ))}
        </div>
      }
    </Row>
  );
};

export default InputGoodsDetails;
