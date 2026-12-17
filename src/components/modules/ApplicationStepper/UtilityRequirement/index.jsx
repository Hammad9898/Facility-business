import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { GetUtilityRequirementsForm } from "../../../../api/guestFormapi";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import InputTextField from "../../../elements/InputTextField";
import "./index.css";
import {useTheme} from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";


const UtilityRequirement = ({ id, sectionData }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode;
  const { control, reset, setValue } = useForm({
    mode: "onChange",
    defaultValues: {
      landAreaSqr: "",
      buildUpArea: "",
      forAllotment: "",
      forHireing: "",
      powerInKW: "",
      waterGallonPerDay: "",
      cftPerDay: "",
      telephone: "",
    },
  });

  // Fetch backend data
  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_utility_requirements", { Id: id }],
    queryFn: GetUtilityRequirementsForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  // Prefill form with backend data (priority) or Redux data
  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (decryptData) {
        setValue("landAreaSqr", decryptData?.landAreaSqr || "");
        setValue("buildUpArea", decryptData?.buildUpArea || "");
        setValue("forAllotment", decryptData?.forAllotment || "");
        setValue("forHireing", decryptData?.forHireing || "");
        setValue("powerInKW", decryptData?.powerInKW || "");
        setValue("waterGallonPerDay", decryptData?.waterGallonPerDay || "");
        setValue("cftPerDay", decryptData?.cftPerDay || "");
        setValue("telephone", decryptData?.telephone || "");
      }
    }
  }, [responseById, reset, setValue]);

  if (ByIdIsFetching) return <FormStepLoader />;

  return (
    <div style={{paddingTop:"10px"}} >
      <h4 className={`${themeMode === "dark" ? "from-heading-dark":"from-heading"}`}>Utility Requirements</h4>
      <div className={`"${themeMode === "dark" ? "input-bg-dark":"input-bg"} mb-4"`}>
        <Row className="">
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="landAreaSqr"
              control={control}
              label="Requirement of Land Area in Sq. Meter"
              required
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="buildUpArea"
              control={control}
              label="Required of built-up Area"
              required
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white" }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="forAllotment"
              control={control}
              label="For Allotment"
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="forHireing"
              control={control}
              label="For Hiring (on rent) (subject to availiblity)"
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="powerInKW"
              control={control}
              label="Requirement of Power (In KW)"
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
              required
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="waterGallonPerDay"
              control={control}
              label="Requirement of Water  (Gallons per day)"
              required
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="cftPerDay"
              control={control}
              label="Requirement of Gas (CFT per day)"
              required
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white"  }}
            />
          </Col>
          <Col lg={4} md={6} sm={12} className="mb-3">
            <InputTextField
              name="telephone"
              control={control}
              label="Service (Telephone)"
              required
              sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05":  "white" }}
            />
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default UtilityRequirement;
