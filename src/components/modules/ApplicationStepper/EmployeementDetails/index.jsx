import { TextField } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import { GetEmploymentForm } from "../../../../api/guestFormapi";
import NewTextField from "../../../elements/NewTextField";
import {useTheme} from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";


const EmployeementDetails = ({ id, sectionData }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const { control, reset, setValue, trigger, getValues } = useForm({
    mode: "onChange",
    defaultValues: {
      managerialLocalEmp: 0,
      technicalLocalEmp: 0,
      highSkilledLocalEmp: 0,
      semiSkilledLocalEmp: 0,
      unSkilledLocalEmp: 0,
      managerialForeignEmp: 0,
      technicalForeignEmp: 0,
      highSkilledForeignEmp: 0,
      semiSkilledForeignEmp: 0,
      unSkilledForeignEmp: 0,
      managerialTotalEmp: 0,
      technicalTotalEmp: 0,
      highSkilledTotalEmp: 0,
      semiSkilledTotalEmp: 0,
      unSkilledTotalEmp: 0,
    },
  });

  // Fetch backend data
  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_employment_details", { Id: id }],
    queryFn: GetEmploymentForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  // Watch input values
  const localValues = useWatch({
    control,
    name: [
      "managerialLocalEmp",
      "technicalLocalEmp",
      "highSkilledLocalEmp",
      "semiSkilledLocalEmp",
      "unSkilledLocalEmp",
    ],
  });
  const foreignValues = useWatch({
    control,
    name: [
      "managerialForeignEmp",
      "technicalForeignEmp",
      "highSkilledForeignEmp",
      "semiSkilledForeignEmp",
      "unSkilledForeignEmp",
    ],
  });

  // Calculate total employment as local + foreign
  useEffect(() => {
    const fields = [
      {
        local: "managerialLocalEmp",
        foreign: "managerialForeignEmp",
        total: "managerialTotalEmp",
      },
      {
        local: "technicalLocalEmp",
        foreign: "technicalForeignEmp",
        total: "technicalTotalEmp",
      },
      {
        local: "highSkilledLocalEmp",
        foreign: "highSkilledForeignEmp",
        total: "highSkilledTotalEmp",
      },
      {
        local: "semiSkilledLocalEmp",
        foreign: "semiSkilledForeignEmp",
        total: "semiSkilledTotalEmp",
      },
      {
        local: "unSkilledLocalEmp",
        foreign: "unSkilledForeignEmp",
        total: "unSkilledTotalEmp",
      },
    ];
    fields.forEach(({ local, foreign, total }) => {
      const localValue = parseFloat(getValues(local)) || 0;
      const foreignValue = parseFloat(getValues(foreign)) || 0;
      setValue(total, (localValue + foreignValue).toFixed(0));
    });
  }, [localValues, foreignValues, setValue, getValues]);

  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (
        decryptData &&
        Array.isArray(decryptData.employmentDetailViewByIdList)
      ) {
        const categoryMap = {
          Manager: "managerial",
          Technical: "technical",
          "Highly Skilled": "highSkilled",
          "Semi-Skilled": "semiSkilled",
          Unskilled: "unSkilled",
        };

        // Initialize form data
        const empData = {
          managerialLocalEmp: "",
          technicalLocalEmp: "",
          highSkilledLocalEmp: "",
          semiSkilledLocalEmp: "",
          unSkilledLocalEmp: "",
          managerialForeignEmp: "",
          technicalForeignEmp: "",
          highSkilledForeignEmp: "",
          semiSkilledForeignEmp: "",
          unSkilledForeignEmp: "",
          managerialTotalEmp: "",
          technicalTotalEmp: "",
          highSkilledTotalEmp: "",
          semiSkilledTotalEmp: "",
          unSkilledTotalEmp: "",
        };

        // Map backend data to form fields
        decryptData.employmentDetailViewByIdList.forEach((item) => {
          const normalizedCategory =
            categoryMap[item.category] ||
            item.category.toLowerCase().replace(/\s+/g, "");
          if (empData[`${normalizedCategory}LocalEmp`] !== undefined) {
            empData[`${normalizedCategory}LocalEmp`] =
              item.localEmployment?.toString() || "";
            empData[`${normalizedCategory}ForeignEmp`] =
              item.foreignEmployment?.toString() || "";
            empData[`${normalizedCategory}TotalEmp`] = (
              (parseFloat(item.localEmployment) || 0) +
              (parseFloat(item.foreignEmployment) || 0)
            ).toFixed(4);
          }
        });

        // Reset form with mapped data
        reset(empData);
      }
    }
  }, [responseById, reset]);

  if (ByIdIsFetching) return <FormStepLoader />;

  return (
      <div>
          <h4 className={`${themeMode === "dark" ? "from-heading-dark": "from-heading"}`}>Employment Details</h4>
          <div className={`${themeMode === "dark" ? "input-bg-dark":"input-bg"} "mb-4"`}>
            <Row className="mb-4">
              {/* Category */}
              <Col lg={3} md={6} sm={12}>
                <Col
                  lg={12}
                  md={12}
                  sm={12}
                  className="text-center"
                  style={{ marginBottom: "30px" }}
                >
                  <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>Category</span>
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    id="cost-type-managerial"
                    type="text"
                    value="Managerial"
                    control={control}
                    name="managerialCategory"
                    InputProps={{
                      readOnly: true,
                      sx: { fontWeight: 400, pointerEvents: "none" },
                    }}
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    id="cost-type-technical"
                    type="text"
                    value="Technical"
                    control={control}
                    name="technicalCategory"
                    InputProps={{
                      readOnly: true,
                      sx: { fontWeight: 400, pointerEvents: "none" },
                    }}
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    id="cost-type-high-skilled"
                    type="text"
                    value="Highly Skilled"
                    control={control}
                    defaultValue="Highly Skilled"
                    name="highSkilledCategory"
                    InputProps={{
                      readOnly: true,
                      sx: { fontWeight: 400, pointerEvents: "none" },
                    }}
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    id="cost-type-semi-skilled"
                    type="text"
                    value="Semi Skilled"
                    control={control}
                    defaultValue="Semi Skilled"
                    name="semiSkilledCategory"
                    InputProps={{
                      readOnly: true,
                      sx: { fontWeight: 400, pointerEvents: "none" },
                    }}
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    id="cost-type-unskilled"
                    type="text"
                    value="Unskilled"
                    control={control}
                    defaultValue="Unskilled"
                    name="unSkilledCategory"
                    InputProps={{
                      readOnly: true,
                      sx: { fontWeight: 400, pointerEvents: "none" },
                    }}
                  />
                </Col>
              </Col>
              {/* Local Employment */}
              <Col lg={3} md={6} sm={12}>
                <Col
                  lg={12}
                  md={12}
                  sm={12}
                  className="text-center"
                  style={{ marginBottom: "30px" }}
                >
                  <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>Local Employment</span>
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="managerialLocalEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="technicalLocalEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="highSkilledLocalEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="semiSkilledLocalEmp"
                    type="number"
                    control={control}
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="unSkilledLocalEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
              </Col>
              {/* Foreign Employment */}
              <Col lg={3} md={6} sm={12}>
                <Col
                  lg={12}
                  md={12}
                  sm={12}
                  className="text-center"
                  style={{ marginBottom: "30px" }}
                >
                  <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>Foreign Employment</span>
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="managerialForeignEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="technicalForeignEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="highSkilledForeignEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="semiSkilledForeignEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="unSkilledForeignEmp"
                    control={control}
                    type="number"
                    required
                  />
                </Col>
              </Col>
              {/* Total Employment */}
              <Col lg={3} md={6} sm={12}>
                <Col
                  lg={12}
                  md={12}
                  sm={12}
                  className="text-center"
                  style={{ marginBottom: "30px" }}
                >
                  <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>Total Employment</span>
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="managerialTotalEmp"
                    control={control}
                    type="text"
                    disabled
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="technicalTotalEmp"
                    control={control}
                    type="text"
                    disabled
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="highSkilledTotalEmp"
                    control={control}
                    type="text"
                    disabled
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="semiSkilledTotalEmp"
                    control={control}
                    type="text"
                    disabled
                  />
                </Col>
                <Col lg={12} md={12} sm={12}>
                  <NewTextField
                    name="unSkilledTotalEmp"
                    control={control}
                    type="text"
                    disabled
                  />
                </Col>
              </Col>
            </Row>
          </div>
        </div>
  );
};

export default EmployeementDetails;
