import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { GetProjectTimeLineForm } from "../../../../api/guestFormapi";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import NewTextField from "../../../elements/NewTextField";
import {useTheme} from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";

const TimeLiineProject = ({ id, sectionData }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const { control, setValue } = useForm({
    mode: "onChange",
    defaultValues: {
      constractionWithinTenMonthPercent: "",
      constractionWithinTwentyFourMonthPercent: "",
      constractionFirstYear: "",
      constractionSecondYear: "",
      installationWithinTenMonthPercent: "",
      installationWithinTwentyFourMonthPercent: "",
      installationFirstYear: "",
      installationSecondYear: "",
    },
  });

  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_ProjectTimeLine", { Id: id }],
    queryFn: GetProjectTimeLineForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });
  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (decryptData) {
        setValue(
          "constractionWithinTenMonthPercent",
          decryptData?.constractionWithinTenMonthPercent || 0
        );
        setValue(
          "constractionWithinTwentyFourMonthPercent",
          decryptData?.constractionWithinTwentyFourMonthPercent || 0
        );
        setValue(
          "constractionFirstYear",
          decryptData?.constractionFirstYear || 0
        );
        setValue(
          "constractionSecondYear",
          decryptData?.constractionSecondYear || 0
        );
        setValue(
          "installationWithinTenMonthPercent",
          decryptData?.installationWithinTenMonthPercent || 0
        );
        setValue(
          "installationWithinTwentyFourMonthPercent",
          decryptData?.installationWithinTwentyFourMonthPercent || 0
        );
        setValue(
          "installationFirstYear",
          decryptData?.installationFirstYear || 0
        );
        setValue(
          "installationSecondYear",
          decryptData?.installationSecondYear || 0
        );
      }
    }
  }, [responseById, setValue]);
  if (ByIdIsFetching) return <FormStepLoader />;

  return (
    <div>
      <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Timeline for Project Completion</h4>
      <div className={`${themeMode === "dark" ? "input-bg-dark":"input-bg"} "mb-4"`}>
        <Row className="">
          <Col lg={4} md={4} sm={12}>
            <Row>
              <Col
                lg={12}
                md={12}
                sm={12}
                className="text-center break-title"
                style={{ marginBottom: "30px" }}
              >
                <span className="break-title" style={{ visibility: "hidden" }}>
                  Type
                </span>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <div className="label-container">
                  <span className={`${themeMode === "dark" ? "label-title-dark":"label-title"}`}>
                    Construction of Building{" "}
                    <span style={{ color: "red" }}>*</span>
                  </span>
                </div>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <div className="label-container">
                  <span className={`${themeMode === "dark" ? "label-title-dark":"label-title"}`}>
                    Installation of Plant/Machinery{" "}
                    <span style={{ color: "red" }}>*</span>
                  </span>
                </div>
              </Col>
            </Row>
          </Col>
          <Col lg={2} md={2} sm={12}>
            <Row>
              <Col
                lg={12}
                md={12}
                sm={12}
                className="text-center"
                style={{ marginBottom: "30px" }}
              >
                <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>With in 10 months</span>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="constractionWithinTenMonthPercent"
                  control={control}
                  type="text"
                  required
                />
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="installationWithinTenMonthPercent"
                  control={control}
                  type="text"
                  required
                />
              </Col>
            </Row>
          </Col>
          <Col lg={2} md={2} sm={12}>
            <Row>
              <Col
                lg={12}
                md={12}
                sm={12}
                className="text-center"
                style={{ marginBottom: "30px" }}
              >
                <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>With in 24 months</span>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="constractionWithinTwentyFourMonthPercent"
                  control={control}
                  type="text"
                  required
                />
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="installationWithinTwentyFourMonthPercent"
                  control={control}
                  type="text"
                  required
                />
              </Col>
            </Row>
          </Col>
          <Col lg={2} md={2} sm={12}>
            <Row>
              <Col
                lg={12}
                md={12}
                sm={12}
                className="text-center"
                style={{ marginBottom: "30px" }}
              >
                <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>
                  1<sup>st Year</sup>
                </span>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="constractionFirstYear"
                  control={control}
                  type="text"
                  required
                />
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="installationFirstYear"
                  control={control}
                  type="text"
                  required
                />
              </Col>
            </Row>
          </Col>
          <Col lg={2} md={2} sm={12}>
            <Row>
              <Col
                lg={12}
                md={12}
                sm={12}
                className="text-center"
                style={{ marginBottom: "30px" }}
              >
                <span className={`${themeMode === "dark" ? "break-title-dark": "break-title"}`}>
                  2<sup>nd Year</sup>
                </span>
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="constractionSecondYear"
                  control={control}
                  type="text"
                  required
                />
              </Col>
              <Col lg={12} md={12} sm={12}>
                <NewTextField
                  name="installationSecondYear"
                  control={control}
                  type="text"
                  required
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default TimeLiineProject;
