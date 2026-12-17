import { TextField } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { GetFinancialDetailForm } from "../../../../api/guestFormapi";
import { getSourceOfFinancingOV } from "../../../../api/lov/services";
import { decryptPayload } from "../../../../helper/encryptPayload";
import { useLovQuery } from "../../../../hooks/useLOVQuerry";
import FileUploaderWithForm from "../../../elements/fileUpload";
import InputSelectField from "../../../elements/InputSelectField";
import InputTextareaField from "../../../elements/InputTextArea";
import ControlledTextField from "../../../elements/NewTextField";
import "./index.css";
import { useTheme } from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";

const ProjectCostBreak = ({ id, sectionData }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;
 const {
    control,
    formState: { errors },
    setValue,
    getValues,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      totalProjectOutFV: 0,
      totalProjectOutLV: 0,
      totalProjectOutTV: 0,
      constructionCostFV: 0,
      constructionCostLV: 0,
      constructionCostTV: 0,
      costOfPlantFV: 0,
      costOfPlantLV: 0,
      costOfPlantTV: 0,
      workingCapitalFV: 0,
      workingCapitalLV: 0,
      workingCapitalTV: 0,
      sourceOfFinancing: "",
      pctOfRawMaterial: null,
      fixedInvestment: "",
      sourceOfProjectFinancingLink: "",
      sourceOfProjectFinancing: "",
      balanceSheet: null,
      balanceSheetLink: "",
      detailsOfProjectFinancingLink: "",
    },
  });

  // Watch input values
  const foreignValues = useWatch({
    control,
    name: [
      "totalProjectOutFV",
      "constructionCostFV",
      "costOfPlantFV",
      "workingCapitalFV",
    ],
  });
  const localValues = useWatch({
    control,
    name: [
      "totalProjectOutLV",
      "constructionCostLV",
      "costOfPlantLV",
      "workingCapitalLV",
    ],
  });
  const totalValues = useWatch({
    control,
    name: [
      "totalProjectOutTV",
      "constructionCostTV",
      "costOfPlantTV",
      "workingCapitalTV",
    ],
  });

  // Calculate totalValue as foreignValue + localValue
  useEffect(() => {
    const fields = [
      {
        fv: "totalProjectOutFV",
        lv: "totalProjectOutLV",
        tv: "totalProjectOutTV",
      },
      {
        fv: "constructionCostFV",
        lv: "constructionCostLV",
        tv: "constructionCostTV",
      },
      { fv: "costOfPlantFV", lv: "costOfPlantLV", tv: "costOfPlantTV" },
      {
        fv: "workingCapitalFV",
        lv: "workingCapitalLV",
        tv: "workingCapitalTV",
      },
    ];
    fields.forEach(({ fv, lv, tv }) => {
      const fvValue = parseFloat(getValues(fv)) || 0;
      const lvValue = parseFloat(getValues(lv)) || 0;
      setValue(tv, (fvValue + lvValue).toFixed(2));
    });
  }, [foreignValues, localValues, setValue, getValues]);

  // Fetch and prefill form data
  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_financial-detail-form", { Id: id }],
    queryFn: GetFinancialDetailForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  const {
    options: sourceOfFinancingOptions,
    isFetching: sourceOfFinancingIsFetching,
    refetch: sourceOfFinancingRefetch,
  } = useLovQuery("get_source-of-financing", getSourceOfFinancingOV);
const [finalDatah , setFinalData ] = useState(null)

   const hasPrefilled = useRef(false);

    useEffect(() => {
      const data = responseById?.data;
      console.log("🔍 DEBUG - Raw data:", data);

      if (data && !hasPrefilled.current) {
        try {
          let finalData = data;
          if (typeof data === "string") {
            try {
              finalData = decryptPayload(data);
            } catch (decryptError) {
              finalData = JSON.parse(data);
            }
          }

          console.log("✅ Final data for form:", finalData);

          setFinalData(finalData?.data ?? finalData);

          // Ensure this runs only once
          hasPrefilled.current = true;
          setFinalData(finalData);
        } catch (error) {
          console.error("❌ Error in data processing:", error);
          hasPrefilled.current = true;
        }
      }
    }, [responseById, setValue]);

     useEffect(()=>{
      if(finalDatah){
   setValue("sourceOfFinancing", finalDatah?.sourceOfFinancingId || "");
   setValue(
     "sourceOfProjectFinancingLink",
     finalDatah?.detailsOfProjectFinancingLink || ""
   );
   setValue(
     "detailsOfProjectFinancing",
     finalDatah?.detailsOfProjectFinancing || ""
   );
   setValue("fixedInvestment", finalDatah?.fixedInvestmentLink || "");
   setValue(
     "balanceSheet",
     finalDatah?.balanceSheetAndCashFlowProjectionsLink || ""
   );
   setValue(
     "balanceSheetLink",
     finalDatah?.balanceSheetAndCashFlowProjectionsLink || ""
   );
   setValue(
     "totalProjectOutFV",
     finalDatah?.projectCostBreakDownDetailByIdList[0]?.foriegn || ""
   );
   setValue(
     "totalProjectOutLV",
     finalDatah?.projectCostBreakDownDetailByIdList[0]?.local || ""
   );
   setValue(
     "totalProjectOutTV",
     finalDatah?.projectCostBreakDownDetailByIdList[0]?.foriegn +
       finalDatah?.projectCostBreakDownDetailByIdList[0]?.local || ""
   );
   setValue(
     "constructionCostFV",
     finalDatah?.projectCostBreakDownDetailByIdList[1]?.foriegn || ""
   );
   setValue(
     "constructionCostLV",
     finalDatah?.projectCostBreakDownDetailByIdList[1]?.local || ""
   );
   setValue(
     "constructionCostTV",
     finalDatah?.projectCostBreakDownDetailByIdList[1]?.foriegn +
       finalDatah?.projectCostBreakDownDetailByIdList[1]?.local || ""
   );
   setValue(
     "costOfPlantFV",
     finalDatah?.projectCostBreakDownDetailByIdList[2]?.foriegn || ""
   );
   setValue(
     "costOfPlantLV",
     finalDatah?.projectCostBreakDownDetailByIdList[2]?.local || ""
   );
   setValue(
     "costOfPlantTV",
     finalDatah?.projectCostBreakDownDetailByIdList[2]?.foriegn +
       finalDatah?.projectCostBreakDownDetailByIdList[2]?.local || ""
   );
   setValue(
     "workingCapitalFV",
     finalDatah?.projectCostBreakDownDetailByIdList[3]?.foriegn || ""
   );

   setValue(
     "workingCapitalLV",
     finalDatah?.projectCostBreakDownDetailByIdList[3]?.local || ""
   );
   setValue(
     "workingCapitalTV",
     finalDatah?.projectCostBreakDownDetailByIdList[3]?.foriegn +
       finalDatah?.projectCostBreakDownDetailByIdList[3]?.local || ""
   );


      }

      },[finalDatah])

  useEffect(() => {
    if (sectionData && !hasPrefilled.current) {
      hasPrefilled.current = true;
      setFinalData(sectionData);
    }
  }, [sectionData]);

  const calculateSum = (valuesArray) =>
    valuesArray
      ?.reduce((sum, val) => sum + (parseFloat(val) || 0), 0)
      .toFixed(2);

  if (ByIdIsFetching) return <FormStepLoader />;

  return (
    <div>
      <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Project Cost Breakdown</h4>
      <div className={`${themeMode === "dark" ? "input-bg-dark" : "input-bg"} mb-4`}>
        <Row className="mb-4 auto-scroll">
          {/* Details */}
          <Col lg={3} md={3} sm={12}>
            <Col
              lg={12}
              md={12}
              sm={12}
              className="text-center"
              style={{ marginBottom: "30px" }}
            >
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>Details</span>
            </Col>
            <Col lg={12} md={12} sm={12}>
              <TextField
                id="cost-type-total"
                type="text"
                defaultValue="Total Project Outlay"
                disabled
                fullWidth
                size="small"
                sx={{
                  marginBottom: "30px",
                  backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white",
                  "& .MuiInputBase-input": { color: "black" },
                }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <TextField
                id="cost-type-construction"
                type="text"
                fullWidth
                size="small"
                disabled
                defaultValue="Construction Cost (Building/Warehouse)"
                sx={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <TextField
                id="cost-type-plant"
                type="text"
                fullWidth
                disabled
                defaultValue="Cost of Plant & Machinery (CIF)"
                size="small"
                sx={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <TextField
                id="cost-type-working"
                type="text"
                fullWidth
                disabled
                defaultValue="Working Capital for 6 Months"
                size="small"
                sx={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12} className="text-center">
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>Total:</span>
            </Col>
          </Col>
          {/* Foreign */}
          <Col lg={3} md={3} sm={12}>
            <Col
              lg={12}
              md={12}
              sm={12}
              className="text-center"
              style={{ marginBottom: "30px" }}
            >
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>Foreign</span>
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="totalProjectOutFV"
                control={control}
                type="number"
                required
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="constructionCostFV"
                control={control}
                type="number"
                required
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="costOfPlantFV"
                control={control}
                type="number"
                required
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="workingCapitalFV"
                control={control}
                type="number"
                required
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12} className="text-center">
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>{calculateSum(foreignValues)}</span>
            </Col>
          </Col>
          {/* Local */}
          <Col lg={3} md={3} sm={12}>
            <Col
              lg={12}
              md={12}
              sm={12}
              className="text-center"
              style={{ marginBottom: "30px" }}
            >
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>Local</span>
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="totalProjectOutLV"
                control={control}
                type="number"
                required
                error={errors.totalProjectOutLV}
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="constructionCostLV"
                control={control}
                type="number"
                required
                error={errors.constructionCostLV}
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="costOfPlantLV"
                control={control}
                type="number"
                required
                error={errors.costOfPlantLV}
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="workingCapitalLV"
                control={control}
                type="number"
                required
                error={errors.workingCapitalLV}
                sx={{ backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", }}
              />
            </Col>
            <Col lg={12} md={12} sm={12} className="text-center">
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>{calculateSum(localValues)}</span>
            </Col>
          </Col>
          {/* Total */}
          <Col lg={3} md={3} sm={12}>
            <Col
              lg={12}
              md={12}
              sm={12}
              className="text-center"
              style={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
            >
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>Total</span>
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="totalProjectOutTV"
                control={control}
                type="number"
                disabled
                style={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="constructionCostTV"
                control={control}
                type="number"
                disabled
                style={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="costOfPlantTV"
                control={control}
                type="number"
                disabled
                style={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
              />
            </Col>
            <Col lg={12} md={12} sm={12}>
              <ControlledTextField
                name="workingCapitalTV"
                control={control}
                type="number"
                disabled
                style={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white" }}
              />
            </Col>
            <Col lg={12} md={12} sm={12} className="text-center">
              <span className={`${themeMode === "dark" ? "break-title-dark" : "break-title"}`}>{calculateSum(totalValues)}</span>
            </Col>
          </Col>
        </Row>
      </div>
      <Row className="mt-5">
        <Col lg={6} md={6} sm={12} className="mb-4 mb-md-0">
          <InputSelectField
            name="sourceOfFinancing"
            control={ control }
            label="Source of Financing"
            options={ sourceOfFinancingOptions || [] }
            isLoading={ sourceOfFinancingIsFetching }
            required
            onInputChange={(event, value, reason) => {
              if (reason === "input") sourceOfFinancingRefetch(value || "");
            }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="detailsOfProjectFinancing"
            control={control}
            label="Source/Details of Project Financing"
            rows={5}
            required
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="sourceOfProjectFinancingLink"
            url={ getValues("sourceOfProjectFinancingLink")}
            control={control}
            label="Source/Details of Project Financing"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="fixedInvestment"
            url={getValues("fixedInvestment")}
            control={control}
            label="Provie details of fixed investment"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="balanceSheet"
            url={getValues("balanceSheetLink")}
            control={control}
            label="Balance Sheet and Cash Flow Projections"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
      </Row>
    </div>
  );
};

export default ProjectCostBreak;
