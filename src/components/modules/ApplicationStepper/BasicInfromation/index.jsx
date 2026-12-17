import { Box, CircularProgress, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { Row, Col } from "reactstrap";
import "./index.css";
import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { GetBasicForm } from "../../../../api/guestFormapi";
import { decryptPayload } from "../../../../helper/encryptPayload";
import { prefillBasicInfoForm } from "./GetData";
import { useSelector } from "react-redux";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { useLovQuery } from "../../../../hooks/useLOVQuerry";
import {
  getCityOV,
  getCountryOV,
  getNationalityOV,
  getZoneLOV,
} from "../../../../api/lov/services";
// feilds import
import FileUploaderWithForm from "../../../elements/fileUpload";
import ImageUpload from "../../../elements/image-uploader";
import MultiSelectAutocomplete from "../../../elements/InputMultiSelectField";
import InputSelectField from "../../../elements/InputSelectField";
import InputTextareaField from "../../../elements/InputTextArea";
import InputTextField from "../../../elements/InputTextField";
import NicInputField from "../../../elements/InputTextField/NicInputField";
import { useTheme } from '../../../../context/theme'

const BasicInfromationForm = ({ id, sectionData }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode;

  const user = useSelector((state) => state?.authSlice?.user);
  const [finalDatah , setFinalData ] = useState(null)
  const [isFormReady, setIsFormReady] = useState(false);
  {
  /*




  */
}
  const { control, getValues, setValue } = useForm({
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
            sno: 1, // Start with 1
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

  const { fields } = useFieldArray({
    control,
    name: "basic_info.directors",
  });

  const selectedCountryId = useWatch({
    control,
    name: "basic_info.country",
  });

  const {
    options: nationalityOptions,
    loading: nationalityLoading,
    setSearchTerm: setNationalitySearchTerm,
  } = useLovQuery("get_nationality_lov", getNationalityOV);

  const {
    options: countryOptions,
    loading: countryLoading,
    setSearchTerm: setCountrySearchTerm,
  } = useLovQuery("get_country_lov", getCountryOV);

  const {
    options: marketSerOptions,
    loading: marketSerLoading,
    setSearchTerm: setMarketSerSearchTerm,
  } = useLovQuery("get_market_lov", getCountryOV);
  const marketSerOptionsRef = useRef(marketSerOptions);
  marketSerOptionsRef.current = marketSerOptions;

  const {
    options: cityOptions,
    loading: cityLoading,
    setSearchTerm: setCitySearchTerm,
  } = useLovQuery(
    "get_city_lov",
    getCityOV,
    { id: selectedCountryId },
    !!selectedCountryId
  );

  const {
    options: getZoneLOVOptions,
    isLoading: isZoneLOVLoading,
    setSearchTerm: setZoneSearchTerm,
  } = useLovQuery("get_zone_lov", getZoneLOV);

  const image = getValues("basic_info.image") || [];
  const photographs = getValues("basic_info.photographs") || [];

  const {
    data: responseById,
    isLoading: ByIdIsLoading,
    isFetching: ByIdIsFetching,
    isError: ByIdIsError,
  } = useQuery({
    queryKey: ["get_basic_info", { Id: id }],
    queryFn: GetBasicForm,
    refetchOnWindowFocus: false,
    enabled: id !== undefined && id !== null && id !== "",
  });

const prefilledApplicationId = useRef(null);
const hasPrefilled = useRef(false);

useEffect(() => {
  const data = responseById?.data;
  console.log("🔍 DEBUG - Raw data:", data);

  if (data && prefilledApplicationId.current !== id) {
    try {
      let finalData = data;
      // If data is string, try to decrypt or parse
      if (typeof data === "string") {
        try {
          finalData = decryptPayload(data);
        } catch (decryptError) {
          console.error(
            "❌ Decryption failed, trying to parse as JSON:",
            decryptError
          );
          finalData = JSON.parse(data);


        }
      }

      console.log("✅ Final data for form:", finalData);

      // Plain JSON responses must also be passed to the prefill step.
      setFinalData(finalData?.data ?? finalData);

      // Ensure this runs only once
      prefilledApplicationId.current = id;

  } catch (error) {
      console.error("❌ Error in data processing:", error);
      // Still mark as prefilled to prevent infinite loops
      prefilledApplicationId.current = id;
    }
  }
}, [id, responseById]);


useEffect(() => {
  let cancelled = false;

  const fillForm = async () => {
    if (!finalDatah) return;

    setIsFormReady(false);
    try {
      await prefillBasicInfoForm({
        data: finalDatah,
        setValue,
        marketSerOptions: marketSerOptionsRef.current,
      });
      if (!cancelled) setIsFormReady(true);
    } catch (error) {
      console.error("Unable to prefill Basic Information form:", error);
      if (!cancelled) setIsFormReady(true);
    }
  };

  fillForm();

  return () => {
    cancelled = true;
  };
}, [finalDatah, setValue]);

const isFormLoading = ByIdIsLoading || ByIdIsFetching || !isFormReady;

useEffect(() => {
  if (sectionData && !hasPrefilled.current) {
    hasPrefilled.current = true;
    setFinalData(sectionData);
  }
}, [sectionData]);



  return (
    <div>
      {ByIdIsError ? (
        <Box
          sx={{
            minHeight: "55vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography color="error">
            Application information could not be loaded.
          </Typography>
        </Box>
      ) : isFormLoading ? (
        <Box
          sx={{
            minHeight: "55vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <CircularProgress />
          <Typography color="text.secondary">
            Loading application information...
          </Typography>
        </Box>
      ) : (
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
                    options={countryOptions}
                    loading={countryLoading}
                    onInputChange={(e, value, reason) => {
                      if (reason === "input") setCountrySearchTerm(value || "");
                    }}
                    required
                  />
                </Col>
                <Col lg={6} md={6} sm={12}>

                  <InputSelectField
                    name="basic_info.city"
                    control={control}
                    label="City"
                    options={cityOptions}
                    loading={cityLoading}
                    onInputChange={(e, value, reason) => {
                      if (reason === "input") setCitySearchTerm(value || "");
                    }}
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
            <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}> Business Details </h4>



             <Col lg={6} md={6} sm={12}>
              <FileUploaderWithForm
                label="Present/Attached Business Details"
                name="basic_info.bussinessDetails"
                url={getValues("basic_info.bussinessDetails")}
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
                url={getValues("basic_info.financialAssociationURL")}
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
                url={getValues("basic_info.financialStatementsUrl")}
                control={control}
                accept={{ "application/pdf": [] }}
                isMultipleFile
              />
            </Col>
            <Col lg={6} md={6} sm={12} style={{ marginBottom: "20px" }}>
              <FileUploaderWithForm
                label="Details of existing (product/value/country of export in last 5 years)"
                name="basic_info.representativeDetails"
                url={getValues("basic_info.representativeDetailsUrl")}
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
                  options={marketSerOptions}
                  loading={marketSerLoading}
                  onInputChange={(event, value, reason) => {
                    if (reason === "input") {
                      setMarketSerSearchTerm(value);
                    }
                  }}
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
                  options={getZoneLOVOptions}
                  isLoading={isZoneLOVLoading}
                  onInputChange={(event, value, reason) => {
                    if (reason === "input") setZoneSearchTerm(value || "");
                  }}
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
                        options={nationalityOptions}
                        loading={nationalityLoading}
                        onInputChange={(event, value, reason) => {
                          if (reason === "input")
                            setNationalitySearchTerm(value || "");
                        }}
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
      )}
    </div>
  );
};
BasicInfromationForm.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  sectionData: PropTypes.object,
};
export default BasicInfromationForm;
