import { Checkbox, FormControlLabel, TextField } from "@mui/material";
import { Row, Col } from "reactstrap";
import "./index.css";
import TypeIORDetails from "./TypeIORDetails";
import FileUploaderWithForm from "../../../../../elements/fileUpload";
import InputTextField from "../../../../../elements/InputTextField";
import InputTextareaField from "../../../../../elements/InputTextArea";
import InputCheckbox from "../../../../../elements/InputCheckbox";
import MultiSelectAutocomplete from "../../../../../elements/InputMultiSelectField";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useTheme } from "../../../../../../context/theme";

const TypeofActivity = ({ id }) => {
  const theme = useTheme();
  const themeMode = theme.themeMode

  const dispatch = useDispatch();
  const { control, trigger, getValues, setValue } = useForm({
    mode: "onChange",
    defaultValues: {
      activity: {
        activityName: "",
        activityDescription: "",
        activityType: {
          tradingNoChangePCT: false,
          changePCT: false,
          isFinancial: false,
          isOthers: false,
        },
        proposedMarketingCheckbox: {
          localGoodsExport: false,
          foreignGoodsLocal: false,
          foreignGoodsForeign: false,
        },
        iorDetailViewModel: [
          {
            finishGoods: "",
            iorDetailHsCodeBaseModel: [],
            uomId: "",
            estimateQty: "",
          },
        ],
        items: "",
        detailsOfProcessAttachment: "",
        detailsOfProcessIfany: "",
        proposedLineOfProduction: "",
        futureProductionPlanItems: "",
        usesOfProducts: "",
        futureProductionPlanItemsSecondary: "",
        technicalCollaborationDetails: "",
        brandManufactureDetails: "",
        salesArrangements: "",
        detailsOfWastages: "",
        pctOfFinalProduction: null,
        pctFinalProductLink: "",
        pctOfRawMaterial: null,
        pctRawMaterialLink: "",
        manufacturingValue: null,
        valueAdditionProcessLink: "",
        technicalCollaboration: null,
        technicalCollaborationLink: "",
        brandManufacture: null,
        brandManufacturingLink: "",
        proposedMarketing: [],
        exFactoryCostType: "",
        cost: [
          {
            costType: "",
            foreignvalue: "",
            totalValue: "0.00",
          },
        ],
      },
    },
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: "activity.cost",
  });

  const typeOfActivityOptions = [
    { label: "No Change in PCT", value: "tradingNoChangePCT" },
    { label: "Change in PCT", value: "changePCT" },
    { label: "Financial", value: "isFinancial" },
    { label: "Others", value: "isOthers" },
  ];
  const proposedMarketingOptions = [
    { value: "localGoodsExport", label: "Local goods for export to abroad" },
    {
      value: "foreignGoodsLocal",
      label: "Foreign goods for export to local market",
    },
    { value: "foreignGoodsForeign", label: "Foreign goods for foreign market" },
  ];
  return (
    <>
      <Col className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Type of Activity</h4>
        <Row className="mt-4 align-items-start">
          {/* Left Column: Name + Description stacked */}
          <Col lg={6} md={6} sm={12} className="mb-3">
            <Row>
              <Col xs={12} className="mb-3">
                <InputTextField
                  name="activity.activityName"
                  control={control}
                  label="Name of the Company"
                  required
                />
              </Col>
              <Col xs={12}>
                <InputTextareaField
                  name="activity.activityDescription"
                  control={control}
                  label="Type of Activity Description"
                  required
                />
              </Col>
            </Row>
          </Col>

          {/* Right Column: Checkbox */}
          <Col lg={6} md={6} sm={12} className="mb-3">
            <InputCheckbox
              name="activity.activityType"
              control={control}
              label="Type of Activity"
              options={typeOfActivityOptions}
              required
            />
          </Col>
        </Row>
      </Col>

      <Row className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Trading/Commercial Project Details</h4>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.items"
            control={control}
            label="Items"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="activity.detailsOfProcessAttachment"
            control={control}
            label="Details of Process"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.detailsOfProcessIfany"
            control={control}
            label="Details of Process (if any)"
            rows={5}
          />
        </Col>
      </Row>

      <Row className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Proposed Marketing</h4>
        <Col lg={6} md={6} sm={12}>
          <MultiSelectAutocomplete
            name="activity.proposedMarketing"
            control={control}
            label="Proposed Marketing"
            required
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputCheckbox
            name="activity.proposedMarketingCheckbox"
            control={control}
            label="Please tick the relevant checkbox"
            options={proposedMarketingOptions}
            required
          />
        </Col>
      </Row>
      <Row className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>
          Manufacturing Concerns (at 100% Capacity)
        </h4>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.proposedLineOfProduction"
            control={control}
            label="Proposed Line of Production"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.futureProductionPlanItems"
            control={control}
            label="Future Production Plan/Items"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.usesOfProducts"
            control={control}
            label="Uses of Products"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.futureProductionPlanItemsSecondary"
            control={control}
            label="Secondary Future Production Plan Items"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.technicalCollaborationDetails"
            control={control}
            label="Technical Collaboration Details"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="activity.technicalCollaboration"
            label="Technical Collaboration Document"
            control={control}
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.brandManufactureDetails"
            control={control}
            label="Brand Manufacturing Details"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="activity.brandManufacture"
            label="Brand Manufacture Document"
            control={control}
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.salesArrangements"
            control={control}
            label="Sales/Marketing/Licensing Arrangements"
            required
            rows={5}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextareaField
            name="activity.detailsOfWastages"
            control={control}
            label="Details of Wastages"
            rows={5}
            required
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <InputTextField
            name="activity.exFactoryCostType"
            control={control}
            label="Ex Factory Cost Type"
            type="number"
            required
          />
        </Col>
      </Row>

      <Row className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>Cost of Production Breakdown</h4>
        <div className={`${themeMode === "dark" ? "" : "input-bg"} mb-4`}>
          {fields?.map((item, index) => (
            <Row key={item.id}>
              <Col lg={3} md={3} sm={12}>
                <InputTextField
                  name={`activity.cost[${index}].sNo`}
                  control={control}
                  label="S. No."
                  defaultValues={index + 1}
                  disable
                  required
                />
              </Col>
              <Col lg={3} md={3} sm={12}>
                <InputTextField
                  name={`activity.cost[${index}].costType`}
                  control={control}
                  label="Cost Type"
                  required
                />
              </Col>
              <Col lg={3} md={3} sm={12}>
                <InputTextField
                  name={`activity.cost[${index}].foreignvalue`}
                  control={control}
                  label="In US $ Million"
                  type="number"
                  required
                />
              </Col>
              <Col lg={3} md={3} sm={12} style={{ display: "flex" }}>
                <InputTextField
                  name={`activity.cost[${index}].totalValue`}
                  control={control}
                  label="Total Value"
                  type="number"
                  disable
                  subSX={{ backgroundColor: "#f5f5f5" }}
                />
              </Col>
            </Row>
          ))}
        </div>
      </Row>

      <Row className="mb-4">
        <h4 className="from-heading" style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}>PCT Details</h4>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="activity.pctOfFinalProduction"
            control={control}
            label="PCT of Final Production"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={6} md={6} sm={12}>
          <FileUploaderWithForm
            name="activity.pctOfRawMaterial"
            control={control}
            label="PCT of Raw Material"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
        <Col lg={12} md={12} sm={12}>
          <FileUploaderWithForm
            name="activity.manufacturingValue"
            control={control}
            label="Manufacturing Value Addition Process"
            required
            accept={{ "application/pdf": [] }}
          />
        </Col>
      </Row>
      {/* IOR Details Table */}
      <TypeIORDetails
        control={control}
      />
    </>
  );
};

export default TypeofActivity;
