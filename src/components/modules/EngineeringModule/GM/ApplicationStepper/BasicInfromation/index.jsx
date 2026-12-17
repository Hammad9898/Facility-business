import { TextField } from "@mui/material";
import { Row, Col } from "reactstrap";
import "./index.css";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import FileUploaderWithForm from "../../../../../elements/fileUpload";
import ImageUpload from "../../../../../elements/image-uploader";
import MultiSelectAutocomplete from "../../../../../elements/InputMultiSelectField";
import InputSelectField from "../../../../../elements/InputSelectField";
import InputTextareaField from "../../../../../elements/InputTextArea";
import InputTextField from "../../../../../elements/InputTextField";
import NicInputField from "../../../../../elements/InputTextField/NicInputField";
import { useTheme } from '../../../../../../context/theme'

const BasicInfromationForm = ({ id }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode;

  const user = useSelector((state) => state?.authSlice?.user);

  const { control, trigger, getValues, setValue } = useForm({
    mode: "onChange",
    defaultValues: {
      basic_info: {
        image: null,
        subContractingZone: "",
        name: user?.userName || "",
        address: "",
        city: "",
        country: "",
        phone: user?.cellNo || "",
        cellno: "",
        email: user?.userEmail || "",
        website: "",
        bussinessDetails: "",
        financialAssociation: "",
        financialStatements: null,
        financialStatementsUrl: "",
        representativeDetails: null,
        representativeDetailsUrl: "",
        financialAssociationURL: "",
        marketsServed: [],
        photographs: [],
        representative: "",
        directors: [
          {
            sno: 1, 
            name: "",
            nationality: "",
            nicPassport: "",
            residentialAddress: "",
            ownerShip: 0,
          },
        ],
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "basic_info.directors",
  });

  const image = getValues("basic_info.image") || [];
  const photographs = getValues("basic_info.photographs") || [];

  return (
    <div>
      <form>
        <div>
          <Row className="align-items-start">
            <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Basic Information</h4>
            <Col lg={8} md={12} sm={12}>
              <Row>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.name"
                    control={control}
                    label="Name of Applicant"
                    required
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.address"
                    control={control}
                    label="Address"
                    required
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputSelectField
                    name="basic_info.country"
                    control={control}
                    label="Country"
                    required
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputSelectField
                    name="basic_info.city"
                    control={control}
                    label="City"
                    required
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.phone"
                    control={control}
                    label="Phone"
                    required
                    type="tel"
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.cellno"
                    control={control}
                    label="Cell No"
                    required
                    type="tel"
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.email"
                    control={control}
                    label="Email"
                    required
                    type="email"
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>
                  <InputTextField
                    name="basic_info.website"
                    control={control}
                    label="Website"
                    required
                    type="url"
                  />
                </Col>
              </Row>
            </Col>
            <Col
              lg={4}
              md={12}
              sm={12}
              style={{
                marginTop: "-20px",
                marginBottom: "20px",
              }}
            >
              <ImageUpload
                required
                name="basic_info.image"
                control={control}
                initialImage={image}
                label="Image of Applicant"
              />
            </Col>
          </Row>
          <Row>
            <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Business Details</h4>
            <Col lg={6} md={6} sm={12}>
              <FileUploaderWithForm
                label="Present/Attached Business Details"
                name="basic_info.bussinessDetails"
                control={control}
                accept={{ "application/pdf": [] }}
                required
              />
            </Col>
            <Col lg={6} md={6} sm={12}>
              <InputTextareaField
                name="basic_info.financialAssociation"
                control={control}
                label="Financial Association/Backing"
                required
                rows={5}
              />
            </Col>
            <Col lg={6} md={6} sm={12}>
              <FileUploaderWithForm
                label="Financial Association"
                name="basic_info.financialAssociationURL"
                control={control}
                accept={{ "application/pdf": [] }}
                required
              />
            </Col>
            <Col
              lg={6}
              md={6}
              sm={12}
              style={{ display: "flex", flexDirection: "column" }}
            >
              <span className="upload-label" style={{ marginBottom: "8px", color: themeMode === "dark" ? "#f6f6f6" : "" }}>
                <span className="bold">(Financial Statements)</span> of two
                years for present/allied Buisness{" "}
                <span style={{ color: "red" }}>*</span>
              </span>
              <FileUploaderWithForm
                label="Financial Statements"
                name="basic_info.financialStatements"
                control={control}
                accept={{ "application/pdf": [] }}
                isMultipleFile
              />
            </Col>
            <Col lg={6} md={6} sm={12} style={{ marginBottom: "20px" }}>
              <FileUploaderWithForm
                label="Details of existing (product/value/country of export in last 5 years)"
                name="basic_info.representativeDetails"
                control={control}
                accept={{ "application/pdf": [] }}
                required
                isMultipleFile
              />
            </Col>
            <Row lg={3} md={3} sm={12}>
              <Col lg={6} md={6} sm={12}>
                <MultiSelectAutocomplete
                  name="basic_info.marketsServed"
                  control={control}
                  label="Markets Served"
                  required
                />
              </Col>

              <Col lg={6} md={6} sm={12} className="mb-4">
                <InputSelectField
                  sx={{ marginBottom: 0 }}
                  name="basic_info.subContractingZone"
                  control={control}
                  label="Subcontracting Zone"
                  required
                />
              </Col>
            </Row>
          </Row>
          <div>
            <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>
              Particulars of Directors/Shareholders/Partners
            </h4>

            <div className={` ${themeMode === "dark" ? "" : "input-bg"}  mb-4`} >
              {fields.map((item, index) => (
                <div key={item.id}>
                  {index > 0 && (
                    <div
                      className={index >= 1 ? "border-on-small" : ""}
                      style={{ marginBottom: "24px", }}
                    />
                  )}
                  <Row>
                    <Col lg={2} md={4} sm={12}>
                      <InputTextField
                        name={`basic_info.directors[${index}].sno`}
                        control={control}
                        label="S. No."
                        disabled
                        type="number"
                        value={index + 1}
                        disable
                        InputProps={{ readOnly: true }}
                      />
                    </Col>
                    <Col lg={2} md={4} sm={12}>
                      <InputTextField
                        name={`basic_info.directors[${index}].name`}
                        control={control}
                        label="Name"
                        required
                      />
                    </Col>
                    <Col lg={2} md={4} sm={12}>
                      <InputSelectField
                        name={`basic_info.directors[${index}].nationality`}
                        control={control}
                        label="Nationality"
                        required
                      />
                    </Col>
                    <Col lg={2} md={4} sm={12}>
                      <NicInputField
                        name={`basic_info.directors[${index}].nicPassport`}
                        control={control}
                        label="NIC/Passport No."
                        required
                      />
                    </Col>
                    <Col lg={2} md={4} sm={12}>
                      <InputTextField
                        name={`basic_info.directors[${index}].residentialAddress`}
                        control={control}
                        label="Residential Address"
                        type="text"
                        required
                      />
                    </Col>
                    <Col
                      lg={2}
                      md={4}
                      sm={12}
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      <InputTextField
                        name={`basic_info.directors[${index}].ownerShip`}
                        control={control}
                        label="% Ownership"
                        type="number"
                        required
                        defaultValues={0}
                      />
                    </Col>
                  </Row>
                </div>
              ))}
            </div>

            <Row>
              <Col lg={6} md={12} sm={12} className="mt-4">
                <InputTextareaField
                  name="basic_info.representative"
                  control={control}
                  label="Representative (If any)"
                  rows={5}
                />
              </Col>
              <Col lg={6} md={12} sm={12} style={{ marginBottom: 20 }}>
                <ImageUpload
                  name="basic_info.photographs"
                  control={control}
                  multiple
                  initialImage={photographs}
                  label="Please provide photographs of sponsors"
                  required
                />
              </Col>
            </Row>
          </div>
        </div>
      </form>
    </div>
  );
};
BasicInfromationForm.propTypes = {
  id: PropTypes.string.isRequired,
};
export default BasicInfromationForm;
