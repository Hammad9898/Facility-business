import { useEffect } from "react";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import { GetExportCommitmentForm } from "../../../../api/guestFormapi";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import NewTextField from "../../../elements/NewTextField";
import { Col, Row } from "reactstrap";
import InputDatePicker from '../../../elements/InputDatePicker'
import {useTheme} from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";

const ExportCommitment = ({ id, sectionData }) => {
  
  const theme = useTheme();
  const themeMode = theme.themeMode;

  const {
    control,
    formState: { errors },
    reset,
    trigger,
    getValues,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      commitmentAnnualExport: 0.0001,
      exportDate: new Date(),
      firstYearExport: 0.0001,
      secondYearExport: 0.0001,
      thirdYearExport: 0.0001,
      fourthYearExport: 0.0001,
      fifthYearExport: 0.0001,
    },
  });

  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_export_commitment_form", { Id: id }],
    queryFn: GetExportCommitmentForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  const parseDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date; // Return Date object or null
  };

  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (!decryptData?.id) {
        return;
      }
      if (decryptData) {
        const parsedDate = parseDate(decryptData.exportDate);
        console.log("Parsed Date for exportDate:", parsedDate);
        const formData = {
          commitmentAnnualExport: decryptData.commitmentAnnualExport || 0.0001,
          exportDate: parsedDate || null,
          firstYearExport: decryptData.firstYearExport || 0.0001,
          secondYearExport: decryptData.secondYearExport || 0.0001,
          thirdYearExport: decryptData.thirdYearExport || 0.0001,
          fourthYearExport: decryptData.fourthYearExport || 0.0001,
          fifthYearExport: decryptData.fifthYearExport || 0.0001,
        };
        reset(formData);
      }
    }
  }, [responseById, reset, getValues]);

  if (ByIdIsFetching) return <FormStepLoader />;

  return (
     <div>
          <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Export Commitment</h4>
          <div className={`${themeMode === "dark" ? "input-bg-dark":"input-bg"} `}>
            <Row className="export-commitment-row">
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>Committed Annual Export</span>
                <NewTextField
                  name="commitmentAnnualExport"
                  control={control}
                  type="number"
                  required
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>
                  Date of Commencement of Exports
                </span>
                <InputDatePicker
                  name="exportDate"
                  control={control}
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>1st Year of Export</span>
                <NewTextField
                  name="firstYearExport"
                  control={control}
                  type="number"
                  required
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>2nd Year of Export</span>
                <NewTextField
                  name="secondYearExport"
                  control={control}
                  type="number"
                  required
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>3rd Year of Export</span>
                <NewTextField
                  name="thirdYearExport"
                  control={control}
                  type="number"
                  required
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>4th Year of Export</span>
                <NewTextField
                  name="fourthYearExport"
                  control={control}
                  type="number"
                  required
                />
              </Col>
              <Col item xs={12} sm={6} className="export-commitment-col">
                <span className={`${themeMode === "dark" ? "export-title-dark" : "export-title"}`}>5th Year of Export</span>
                <NewTextField
                  name="fifthYearExport"
                  control={control}
                  required
                  type="number"
                />
              </Col>
            </Row>
          </div>
        </div>
  )
};

export default ExportCommitment;
