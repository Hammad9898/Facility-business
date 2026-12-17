import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { Col, Row } from "reactstrap";
import { GetComplianceForm } from "../../../../api/guestFormapi";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import FileUploaderWithForm from "../../../elements/fileUpload";
import { useForm } from "react-hook-form";
import {useTheme} from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";

const DetailsofCompliance = ({ id, sectionData }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const { control, setValue, getValues } = useForm({
    mode: "onChange",
    defaultValues: {
      fireSafetySystem: null,
      identificationDischarge: null,
      solidWaste: null,
      EffluentTreatmentPlant: null,
      MedicalCheckup: null,
    },
  });

  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_compliance_details", { Id: id }],
    queryFn: GetComplianceForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (decryptData) {
        const processFile = (url, defaultName) => {
          if (!url) return null;
          const fileName = url.split("/").pop() || defaultName;
          const extension = fileName.split(".").pop()?.toLowerCase();
          if (extension !== "pdf") {
            console.warn(`File ${fileName} is not a PDF.`);
          }
          return { name: fileName };
        };
        setValue(
          "fireSafetySystem",
          processFile(decryptData.fireSafetySystemLink, "FireSafetySystem.pdf")
        );
        setValue(
          "identificationDischarge",
          processFile(
            decryptData.effluentDischargeIdentificationLink,
            "IdentificationDischarge.pdf"
          )
        );
        setValue(
          "solidWaste",
          processFile(decryptData.solidWasteManagementLink, "SolidWaste.pdf")
        );
        setValue(
          "EffluentTreatmentPlant",
          processFile(
            decryptData.effluentTreatmentPlantLink,
            "EffluentTreatmentPlant.pdf"
          )
        );
        setValue(
          "MedicalCheckup",
          processFile(
            decryptData.periodicMedicalCheckupEmployeesLink,
            "MedicalCheckup.pdf"
          )
        );
      }
    }
  }, [responseById, setValue]);

  if (ByIdIsFetching) return <FormStepLoader />;

  return (
    <div>
      <Row>
        <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Details of Compliance</h4>
        <Col lg={6} md={6} sm={12} style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <FileUploaderWithForm
              // url={decryptData?.effluentDischargeIdentificationLink}
              name="fireSafetySystem"
              label="Fire Safety System"
              control={control}
              accept={{ "application/pdf": [] }}
            />
          </div>
        </Col>
        <Col lg={6} md={6} sm={12} className="mb-4">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <FileUploaderWithForm
              // url={decryptData?.effluentDischargeIdentificationLink}
              name="identificationDischarge"
              control={control}
              label="Identification of Effluent Discharge"
              accept={{ "application/pdf": [] }}
            />
          </div>
        </Col>
        <Col lg={6} md={6} sm={12} className="mb-4">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <FileUploaderWithForm
              // url={decryptData?.solidWasteManagementLink}
              name="solidWaste"
              label="Solid Waste Management"
              control={control}
              accept={{ "application/pdf": [] }}
            />
          </div>
        </Col>
        <Col lg={6} md={6} sm={12} className="mb-4">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <FileUploaderWithForm
              // url={decryptData?.effluentTreatmentPlantLink}
              name="EffluentTreatmentPlant"
              label="Effluent Treatment Plant"
              control={control}
              accept={{ "application/pdf": [] }}
            />
          </div>
        </Col>
        <Col lg={6} md={6} sm={12} className="mb-4">
          <div style={{ display: "flex", flexDirection: "column" }}>
            <FileUploaderWithForm
              // url={decryptData?.periodicMedicalCheckupEmployeesLink}
              name="MedicalCheckup"
              label="Periodic Medical Checkup of Employees"
              control={control}
              accept={{ "application/pdf": [] }}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default DetailsofCompliance;
