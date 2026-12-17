import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { Col, Row } from "reactstrap";
import { GetSubContractForm } from "../../../../api/guestFormapi";
import { getIORDetails } from "../../../../api/lov/services";
import { resolvePayloadData } from "../../../../helper/encryptPayload";
import FileUploaderWithForm from "../../../elements/fileUpload";
import InputCheckbox from "../../../elements/InputCheckbox";
import InputTextField from "../../../elements/InputTextField";
import InputOutputRatioDetails from "./InputOutputRatioDetails";
import IORDetails from "./IORDetails";
import "./index.css";
import { useSelector } from "react-redux";
import { useTheme } from '../../../../context/theme'
import FormStepLoader from "../FormStepLoader";

const SubContractingDetails = ({ id, sectionData }) => {

  const theme = useTheme();
  const themeMode = theme.themeMode;

  const userId = useSelector((state) => state?.auth?.user?.userId);

  const { control, trigger, getValues, setValue } = useForm({
    defaultValues: {
      // checkbox
      subContractingPlans: {
        isPartOfProduction: false,
        isPartOfParticular: true,
        isZoneUnitTariff: false,
      },
      // numbers
      annualExport: null,
      costOfProduction: null,
      epzaCharges: null,
      presumptiveTax: null,
      netSalesRevenue: null,
      valueAddionInZonePerent: null,
      // pdf's
      letterOfIntentLink: "",
      epzaApplicationForm: "",
      feasibilityReport: "",
      withdrawalLegalCases: "",
      includeMemorandum: "",
      certificateOfIncorporation: "",
      indemnityBonds: "",
      epzaDuesClearance: "",
      nocsFromBanks: "",
      newspaperClipping: "",
      transferFees: "",
      nocCustoms: "",
      rawMaterialsFinishedGoods: "",
      ehsCompliance: "",
      inputOutputRatios: "",
      importExportDetails: "",
      machineryList: "",
      undertaking: "",
      iorDetailViewModel: [],
      inputRwMaterailDetailAddModel: {
        importRawMaterial: "",
        estimatedImportValue: "",
        porcessingInvoled: "",
        finalItemProduced: "",
        estimatedAnnual80Per: "",
        estimatedAnnual20Per: "",
        totalEstimatdAnnualExports: "",
      },
    },
    mode: "onChange",
  });
  const { fields, append, remove, replace, update } = useFieldArray({
    control,
    name: "iorDetailViewModel",
  });
  console.log(userId, 'asfsafsasa');
  const {
    fields: fields2,
    append: append2,
    remove: remove2,
    replace: replace2,
  } = useFieldArray({
    control,
    name: "inputAndOutputGoods",
  });

  const {
    data: response,
    isSuccess: firstQuerySuccess,
    // isFetching: ByIdIsFetching,
    // refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_iorDetails", id],
    queryFn: () => getIORDetails(id),
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: !!id,
  });

  console.log(response?.data?.data, "what is this");

  useEffect(() => {
    if (response) {
      setValue(
        "iorDetailViewModel",
        transformApiDataToFormData(response?.data?.data)
      );
      console.log(transformApiDataToFormData(response?.data?.data), "oyeee");
    }
  }, [response]);

  const {
    data: responseById,
    isFetching: ByIdIsFetching,
    refetch: ByIdRefetch,
  } = useQuery({
    queryKey: ["get_sub_contracting_type", { Id: id }],
    queryFn: GetSubContractForm,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled: firstQuerySuccess,
  });

  const transformApiDataToFormData = (apiData) => {
    return apiData?.map((item) => ({
      id: item.id, // Preserve the original ID
      finishGoods: item.finishGoods || "",
      iorDetailHsCodeBaseModel:
        item.iorDetailsHSCodeViewModel?.map((hsCode) => ({
          label: hsCode?.hsCode,
          value: hsCode?.id,
        })) || [],
      uomId: item.uomId || "",
      estimateQty: item.estimatedQuantity?.toString() || "",
      iorDetailsHSCodeViewModel: item.iorDetailsHSCodeViewModel || [], // Preserve original HS code data
      inputGoodsDetailBaseModel: [
        {
          inputGoods: "",
          inputPerKgs: "",
          hsCodeId: "",
          uomId: "",
          wastages5Per: "",
          totalInput: "",
          totalConsumption: "",
          totalInputWithWastage: "",
          totalOutPut: "",
        },
      ],
    }));
  };

  // Prefill form with Redux data
  useEffect(() => {
    const data = responseById?.data;
    if (data) {
      const decryptData = resolvePayloadData(data);
      if (decryptData) {
        setValue("subContractingPlans", {
          isPartOfProduction:
            decryptData?.subContractingPlans?.isPartOfProduction || false,
          isPartOfParticular:
            decryptData?.subContractingPlans?.isPartOfParticular || true,
          isZoneUnitTariff:
            decryptData?.subContractingPlans?.isZoneUnitTariff || false,
        });
        setValue("annualExport", decryptData?.annualExport || null);
        setValue("costOfProduction", decryptData?.costOfProduction || null);
        setValue("netSalesRevenue", decryptData?.netSaleRevenue || null);
        setValue("epzaCharges", decryptData?.epzaCharges || null);
        setValue("presumptiveTax", decryptData?.presumptiveTax || null);
        setValue(
          "valueAddionInZonePerent",
          decryptData?.valueAddionInZonePerent || null
        );
        // Set file uploads
        setValue("letterOfIntentLink", decryptData?.letterOfIntentLink);
        setValue("epzaApplicationForm", decryptData?.epzaApplicationFormLink);
        setValue("feasibilityReport", decryptData?.feasibilityReportLink);
        setValue("withdrawalLegalCases", decryptData?.withdrawalLegalCaseLink);
        setValue(
          "certificateOfIncorporation",
          decryptData?.certificationOfIncorporationLink
        );
        setValue("includeMemorandum", decryptData?.articalOfAssociationLink);
        setValue("indemnityBonds", decryptData?.indemnityBondLink);
        setValue("futureAgrUndertaking", decryptData?.utilityBillLink);
        setValue("customsIndemnityNoc", decryptData?.lossesOrDemageLink);
        setValue("epzaDuesClearance", decryptData?.epzaDuesLink);
        setValue("nocsFromBanks", decryptData?.nocsFromBankLink);
        setValue("newspaperClipping", decryptData?.newsPaperClippingLink);
        setValue("transferFees", decryptData?.transferLink);
        setValue("nocCustoms", decryptData?.nocCustomerLink);
        setValue(
          "rawMaterialsFinishedGoods",

          decryptData?.detailsOfRawMeterialLink
        );
        setValue("ehsCompliance", decryptData?.ehsLink);
        setValue("inputOutputRatios", decryptData?.iorLink);
        setValue("importExportDetails", decryptData?.importExportLink);
        setValue("machineryList", decryptData?.machineryLink);
        setValue("undertaking", decryptData?.underTakingLink);
        // Set iorDetailViewModel
        if (getValues("iorDetailViewModel")) {
          const parentdecryptData = getValues("iorDetailViewModel");
          const updatedData = parentdecryptData?.map((parent) => {
            const matchingChildren =
              decryptData?.inputGoodsDetailViewByIdList?.filter(
                (child) => child?.iorDetailId === parent.id
              );
            if (matchingChildren?.length > 0) {
              return {
                ...parent,
                inputGoodsDetailBaseModel: matchingChildren.map((child) => ({
                  inputGoods: child.inputGoods,
                  inputPerKgs: child.inputPerKgs,
                  hsCodeId: child.hsCodeId,
                  uomId: child.uomId,
                  wastages5Per: child.wastages5Per,
                  totalInput: child.totalInput,
                  totalConsumption: child.totalConsumption,
                  totalInputWithWastage: child.totalInputWithWastage,
                  totalOutPut: child.totalOutPut,
                })),
              };
            }
            return parent;
          });

          setValue("iorDetailViewModel", updatedData);
        }
        setValue(
          "inputRwMaterailDetailAddModel",
          decryptData?.inputRwMaterailDetailViewByIdModel
        );
      }
    }
  }, [responseById, setValue]);

  if (ByIdIsFetching) return <FormStepLoader />;

  const subContractingPlansOptions = [
    {
      value: "isPartOfProduction",
      label: "Subcontracting is Part of the Production Process",
    },
    {
      value: "isPartOfParticular",
      label: "Subcontracting is Part of Particular Processes (Occasionally)",
    },
    {
      value: "isZoneUnitTariff",
      label: "Subcontracting would be done in Zone unit or from tariff area",
    },
  ];

  return (
    <>
      <Row className="mb-4">
        <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Subcontracting Details</h4>
        <Col lg={12} className="mb-4">
          <InputCheckbox
            name="subContractingPlans"
            control={control}
            label="Subcontracting Plans"
            required
            options={subContractingPlansOptions}
          />
        </Col>
        <hr />
      </Row>
      <Row>
        <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Project Summary</h4>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="annualExport"
            control={control}
            label="Committed Annual Export (FOB Value)"
            type="number"
            required
          />
        </Col>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="costOfProduction"
            control={control}
            label="Cost of Production (Ex-Factory)"
            type="number"
            required
          />
        </Col>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="epzaCharges"
            control={control}
            label="EPZA Charge (0.5% of FOB Value)"
            type="number"
            required
          />
        </Col>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="presumptiveTax"
            control={control}
            label="Presumptive Tax"
            type="number"
          />
        </Col>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="netSalesRevenue"
            control={control}
            label="Net Sales Revenue"
            type="number"
          />
        </Col>
        <Col lg={4} md={4} sm={12}>
          <InputTextField
            name="valueAddionInZonePerent"
            control={control}
            label="Value Addition in the Zone (%)"
            type="number"
          />
        </Col>
        <hr />
      </Row>
      <Row className="mt-2">
        <h4 className={`${themeMode === "dark" ? "from-heading-dark" : "from-heading"}`}>Attachments to Include in the Form</h4>
        {[
          {
            name: "letterOfIntentLink",
            title: "Letter of Intent / Consent",
            description: "Signed by all shareholders/partners.",
            optional: true,
          },
          {
            name: "epzaApplicationForm",
            title: "EPZA Application Form",
            description: "Attach copies of passport/CNIC.",
            optional: true,
          },
          {
            name: "feasibilityReport",
            title: "Feasibility Report",
            description: "A comprehensive and updated report.",
            optional: true,
          },
          {
            name: "withdrawalLegalCases",
            title: "Withdrawal of Legal Cases (if applicable)",
            description:
              "Evidence of withdrawing any case from the Court of Law.",
            optional: true,
          },
          {
            name: "certificateOfIncorporation",
            title: "Certificate of Incorporation",
            description:
              "Issued by the Securities and Exchange Commission of Pakistan (SECP).",
            optional: true,
          },
          {
            name: "includeMemorandum",
            title: "",
            description: "Include Memorandum & Articles of Association.",
            optional: true,
          },
          {
            name: "indemnityBonds",
            title: "Indemnity Bonds",
            description:
              "From current shareholders, indemnifying EPZA against claims, encumbrances, charges, damages, etc., due to the sale/transfer of the project.",
            optional: true,
          },
          {
            name: "futureAgrUndertaking",
            title: "",
            description:
              "An undertaking to pay future AGR and utility bills starting from the transfer date.",
            optional: true,
          },
          {
            name: "customsIndemnityNoc",
            title: "",
            description:
              "From new shareholders, indemnifying Customs against losses or damages resulting from the transfer/mutation of the project.",
            optional: true,
          },
        ].map(({ name, title, description }) => (
          <Col
            lg={6}
            md={6}
            sm={12}
            className="mb-4"
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              minHeight: "120px", // Ensure consistent height
            }}
          >
            <div className="d-flex" style={{ flexDirection: "column" }}>
              {title && <span className={` ${ themeMode === "dark" ? "upload-title-dark":"upload-title"} mb-2`}>{title}</span>}
              <FileUploaderWithForm
                url={getValues(name)}
                name={name}
                control={control}
                accept={{ "application/pdf": [] }}
                label={description}
              />
            </div>
          </Col>
        ))}
        <Col lg={6} md={6} sm={12} className="mb-4"></Col>
        {[
          {
            name: "epzaDuesClearance",
            title: "EPZA Dues Clearance Receipt",
            description:
              "Issued by Finance, Engineering, and KEPZ Emergency Medical Center.",
            optional: true,
          },
          {
            name: "nocsFromBanks",
            title: "NOCs from Banks",
            description:
              "Obtained from the OBU branch of banks operating the unit’s accounts.",
            optional: true,
          },
          {
            name: "newspaperClipping",
            title: "Newspaper Clipping",
            description: "Proof of advertisement regarding the sale/transfer.",
          },
          {
            name: "transferFees",
            title: "Transfer/Change of Company Name Fees",
            description: "Payment of US $5.00 per square meter.",
          },
          {
            name: "nocCustoms",
            title: "NOC from the Collector Customs",
            description: "Authorization from Customs for the transfer.",
            optional: true,
          },
          {
            name: "rawMaterialsFinishedGoods",
            title: "Detailed List of Raw Materials and Finished Goods",
            description:
              "Include PCT codes for both input (raw materials) and output (finished goods).",
            optional: true,
          },
          {
            name: "ehsCompliance",
            title: "Environmental, Health, and Safety (EHS) Compliance",
            description: "Documentation of compliance with EHS requirements.",
            optional: true,
          },
          {
            name: "inputOutputRatios",
            title: "Input/Output Ratios (IOR)",
            description: "A detailed list of input-to-output ratios.",
            optional: true,
          },
          {
            name: "importExportDetails",
            title: "Details of Import and Export",
            description:
              "Performa detailing import and export activities, including PCT codes.",
            optional: true,
          },
          {
            name: "machineryList",
            title: "Machinery List",
            description: "Detailed list of machinery with PCT codes.",
            optional: true,
          },
          {
            name: "undertaking",
            title: "Undertaking",
            description: "A signed declaration as required by EPZA.",
            optional: true,
          },
        ].map(({ name, title, description }) => (
          <Col
            lg={6}
            md={6}
            sm={12}
            className="mb-4"
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              minHeight: "120px",
            }}
          >
            <div className="d-flex" style={{ flexDirection: "column" }}>
              {title && <span className={` ${ themeMode === "dark" ? "upload-title-dark":"upload-title"} mb-2`}>{title}</span>}
              <FileUploaderWithForm
                url={getValues(name)}
                name={name}
                control={control}
                accept={{ "application/pdf": [] }}
                label={description}
              />
            </div>
          </Col>
        ))}
      </Row>
      <IORDetails
        update={update}
        trigger={trigger}
        getValues={getValues}
        fields={fields}
        control={control}
        append={append}
        remove={remove}
        setValue={setValue}
      />
      {<InputOutputRatioDetails control={control} />}
    </>
  );
};

export default SubContractingDetails;
