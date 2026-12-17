import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import LayoutDashboard from "../Layout/dashboard";
import Login from "../Pages/Authentication/Login";
import AuthLayout from "../Pages/Authentication/AuthLayout";
import ForgetPassword from "../Pages/Authentication/ForgetPassword";
import ChangePassword from "../Pages/Authentication/ChangePassword";
import Protected from "./Protected";
import HelpdeskPage from "../Pages/FMPages/GM/Helpdesk";
import NotFoundPage from "../Pages/NotFoundPage";
import DepartmentHome from "./DepartmentHome";
const Dashboard = lazy(() => import("../Pages/GMPages/dashboard"));
const Workflow = lazy(() => import("../Pages/GMPages/workflow"));
const FinalAgreement = lazy(() => import("../Pages/GMPages/FinalAggrement"));
const ApplicationInfo = lazy(() => import("../Pages/GMPages/Application"));
const InitialScrutiny = lazy(() => import("../Pages/GMPages/InitialScrutiny"));
const CallForAdditionalDocument = lazy(
  () => import("../Pages/GMPages/CallForAdditionalDocument")
);
const ShortComingCorrespondence = lazy(
  () => import("../Pages/GMPages/ShortComingCorrespondence")
);
const GeneralNoticeCorrespondence = lazy(
  () => import("../Pages/GMPages/GenenralNotice")
);
const ProvisionalAgreement = lazy(
  () => import("../Pages/GMPages/ProvisionalAgreement")
);
const Recommendation = lazy(() => import("../Pages/GMPages/Recommendations"));
const Payments = lazy(() => import("../Pages/GMPages/Payments"));
const Invoice = lazy(() => import("../Pages/GMPages/Invoice"));

const AdditionalDocPage = lazy(
  () => import("../Pages/AdditionalPages/AdditionalDoc")
);
const ShortComingPage = lazy(
  () => import("../Pages/AdditionalPages/ShortComing")
);
const GeneralCorrespondencePage = lazy(
  () => import("../Pages/AdditionalPages/GeneralCorrespondence")
);

//for EM pages(GM)
const Dashboard1 = lazy(() => import("../Pages/EMPages/GM/dashboard"));
const PhysicalInspection1 = lazy(
  () => import("../Pages/EMPages/GM/PhysicalInspection")
);
const FinalApproval1 = lazy(() => import("../Pages/EMPages/GM/FinalApproval"));
const PossessionOrder1 = lazy(
  () => import("../Pages/EMPages/GM/PossessionOrder")
);
const SiteContructionPlan1 = lazy(
  () => import("../Pages/EMPages/GM/SiteConstructionPlan")
);
const DrawingApproval1 = lazy(
  () => import("../Pages/EMPages/GM/DrawingApproval")
);
const Recommendation1 = lazy(
  () => import("../Pages/EMPages/GM/Recommendation")
);
const Payment1 = lazy(() => import("../Pages/EMPages/GM/Payment"));
const RequestForm1 = lazy(() => import("../Pages/EMPages/GM/RequestForm"));
const Surveillance1 = lazy(() => import("../Pages/EMPages/GM/Surveillance"));
const Electrical1 = lazy(() => import("../Pages/EMPages/GM/Electrical"));
const Wastage1 = lazy(() => import("../Pages/EMPages/GM/Wastage"));
const Auction1 = lazy(() => import("../Pages/EMPages/GM/Auction"));
const Helpdesk1 = lazy(() => import("../Pages/EMPages/GM/Helpdesk"));
// for EM pages (AM)
const PhysicalInspection2 = lazy(
  () => import("../Pages/EMPages/AM/PhysicalInspection")
);
const FinalApproval2 = lazy(() => import("../Pages/EMPages/AM/FinalApproval"));
const PossessionOrder2 = lazy(
  () => import("../Pages/EMPages/AM/PossessionOrder")
);
const SiteContructionPlan2 = lazy(
  () => import("../Pages/EMPages/AM/SiteConstructionPlan")
);
const DrawingApproval2 = lazy(
  () => import("../Pages/EMPages/AM/DrawingApproval")
);
const RequestForm2 = lazy(() => import("../Pages/EMPages/AM/RequestForm"));
const Surveillance2 = lazy(() => import("../Pages/EMPages/AM/Surveillance"));
const Electrical2 = lazy(() => import("../Pages/EMPages/AM/Electrical"));
const Wastage2 = lazy(() => import("../Pages/EMPages/AM/Wastage"));
const Auction2 = lazy(() => import("../Pages/EMPages/AM/Auction"));
const Helpdesk2 = lazy(() => import("../Pages/EMPages/AM/Helpdesk"));
//for EM pages(DM)
const PhysicalInspection3 = lazy(
  () => import("../Pages/EMPages/DM/PhysicalInspection")
);
const FinalApproval3 = lazy(() => import("../Pages/EMPages/DM/FinalApproval"));
const PossessionOrder3 = lazy(
  () => import("../Pages/EMPages/DM/PossessionOrder")
);
const SiteContructionPlan3 = lazy(
  () => import("../Pages/EMPages/DM/SiteConstructionPlan")
);
const DrawingApproval3 = lazy(
  () => import("../Pages/EMPages/DM/DrawingApproval")
);
const Recommendation3 = lazy(
  () => import("../Pages/EMPages/DM/Recommendation")
);
const Payment3 = lazy(() => import("../Pages/EMPages/DM/Payment"));
const RequestForm3 = lazy(() => import("../Pages/EMPages/DM/RequestForm"));
const Surveillance3 = lazy(() => import("../Pages/EMPages/DM/Surveillance"));
const Electrical3 = lazy(() => import("../Pages/EMPages/DM/Electrical"));
const Wastage3 = lazy(() => import("../Pages/EMPages/DM/Wastage"));
const Auction3 = lazy(() => import("../Pages/EMPages/DM/Auction"));
const Helpdesk3 = lazy(() => import("../Pages/EMPages/DM/Helpdesk"));
//for EM pages(MD)
const PhysicalInspection4 = lazy(
  () => import("../Pages/EMPages/MD/PhysicalInspection")
);
const FinalApproval4 = lazy(() => import("../Pages/EMPages/MD/FinalApproval"));
const PossessionOrder4 = lazy(
  () => import("../Pages/EMPages/MD/PossessionOrder")
);
const SiteContructionPlan4 = lazy(
  () => import("../Pages/EMPages/MD/SiteConstructionPlan")
);
const DrawingApproval4 = lazy(
  () => import("../Pages/EMPages/MD/DrawingApproval")
);
const Recommendation4 = lazy(
  () => import("../Pages/EMPages/MD/Recommendation")
);
const Payment4 = lazy(() => import("../Pages/EMPages/MD/Payment"));
const RequestForm4 = lazy(() => import("../Pages/EMPages/MD/RequestForm"));
const Surveillance4 = lazy(() => import("../Pages/EMPages/MD/Surveillance"));
const Electrical4 = lazy(() => import("../Pages/EMPages/MD/Electrical"));
const Wastage4 = lazy(() => import("../Pages/EMPages/MD/Wastage"));
const Auction4 = lazy(() => import("../Pages/EMPages/MD/Auction"));
const Helpdesk4 = lazy(() => import("../Pages/EMPages/MD/Helpdesk"));
//for EM pages(DD)
const PhysicalInspection5 = lazy(
  () => import("../Pages/EMPages/DD/PhysicalInspection")
);
const FinalApproval5 = lazy(() => import("../Pages/EMPages/DD/FinalApproval"));
const PossessionOrder5 = lazy(
  () => import("../Pages/EMPages/DD/PossessionOrder")
);
const SiteContructionPlan5 = lazy(
  () => import("../Pages/EMPages/DD/SiteConstructionPlan")
);
const DrawingApproval5 = lazy(
  () => import("../Pages/EMPages/DD/DrawingApproval")
);
const Recommendation5 = lazy(
  () => import("../Pages/EMPages/DD/Recommendation")
);
const Payment5 = lazy(() => import("../Pages/EMPages/DD/Payment"));
const RequestForm5 = lazy(() => import("../Pages/EMPages/DD/RequestForm"));
const Surveillance5 = lazy(() => import("../Pages/EMPages/DD/Surveillance"));
const Electrical5 = lazy(() => import("../Pages/EMPages/DD/Electrical"));
const Wastage5 = lazy(() => import("../Pages/EMPages/DD/Wastage"));
const Auction5 = lazy(() => import("../Pages/EMPages/DD/Auction"));
const Helpdesk5 = lazy(() => import("../Pages/EMPages/DD/Helpdesk"));
//for EM pages(CD)
const PhysicalInspection6 = lazy(
  () => import("../Pages/EMPages/CD/PhysicalInspection")
);
const FinalApproval6 = lazy(() => import("../Pages/EMPages/CD/FinalApproval"));
const PossessionOrder6 = lazy(
  () => import("../Pages/EMPages/CD/PossessionOrder")
);
const SiteContructionPlan6 = lazy(
  () => import("../Pages/EMPages/CD/SiteConstructionPlan")
);
const DrawingApproval6 = lazy(
  () => import("../Pages/EMPages/CD/DrawingApproval")
);
const Recommendation6 = lazy(
  () => import("../Pages/EMPages/CD/Recommendation")
);
const Payment6 = lazy(() => import("../Pages/EMPages/CD/Payment"));
const RequestForm6 = lazy(() => import("../Pages/EMPages/CD/RequestForm"));
const Surveillance6 = lazy(() => import("../Pages/EMPages/CD/Surveillance"));
const Electrical6 = lazy(() => import("../Pages/EMPages/CD/Electrical"));
const Wastage6 = lazy(() => import("../Pages/EMPages/CD/Wastage"));
const Auction6 = lazy(() => import("../Pages/EMPages/CD/Auction"));
const Helpdesk6 = lazy(() => import("../Pages/EMPages/CD/Helpdesk"));
//for HRMS pages
const Dashboard7 = lazy(() => import("../Pages/HRMSPages/dashboard"));
const Department7 = lazy(() => import("../Pages/HRMSPages/department"));
const Unit7 = lazy(() => import("../Pages/HRMSPages/unit"));
const Designation7 = lazy(() => import("../Pages/HRMSPages/Designation"));
const HOD7 = lazy(() => import("../Pages/HRMSPages/hod"));
const PayScale7 = lazy(() => import("../Pages/HRMSPages/payScale"));
const SanctionPost7 = lazy(() => import("../Pages/HRMSPages/sanctionPost"));
const JobSpecification7 = lazy(
  () => import("../Pages/HRMSPages/jobSpecification")
);
const JobKPI7 = lazy(() => import("../Pages/HRMSPages/jobKPI"));
const Allowance7 = lazy(() => import("../Pages/HRMSPages/allowance"));
const Qualification7 = lazy(() => import("../Pages/HRMSPages/qualification"));
const NewsPaper7 = lazy(() => import("../Pages/HRMSPages/newsPaper"));
const LetterType7 = lazy(() => import("../Pages/HRMSPages/letterType"));
const TrainingType7 = lazy(() => import("../Pages/HRMSPages/trainingType"));
const LoanCategory7 = lazy(() => import("../Pages/HRMSPages/loanCategory"));
const MachineInformation7 = lazy(
  () => import("../Pages/HRMSPages/machineInformation")
);
const InOutCategory7 = lazy(() => import("../Pages/HRMSPages/inOutCategory"));
const Roster7 = lazy(() => import("../Pages/HRMSPages/roster"));
const Nationality7 = lazy(() => import("../Pages/HRMSPages/Nationality"));
const City7 = lazy(() => import("../Pages/HRMSPages/City"));
const Domicile7 = lazy(() => import("../Pages/HRMSPages/Domicile"));
const ReasonofLeaving7 = lazy(
  () => import("../Pages/HRMSPages/ReasonofLeaving")
);
const Relation7 = lazy(() => import("../Pages/HRMSPages/Relation"));
const Religion7 = lazy(() => import("../Pages/HRMSPages/Religion"));
const ServiceIndustry7 = lazy(
  () => import("../Pages/HRMSPages/ServiceIndustry")
);
const Discipline7 = lazy(() => import("../Pages/HRMSPages/Discipline"));
const LeaveType7 = lazy(() => import("../Pages/HRMSPages/LeaveType"));
const LeavePolicies7 = lazy(() => import("../Pages/HRMSPages/LeavePolicies"));
const Penalty7 = lazy(() => import("../Pages/HRMSPages/Penalty"));
const LawAndRule7 = lazy(() => import("../Pages/HRMSPages/LawAndRule"));
const FirstInterviewCall7 = lazy(
  () => import("../Pages/HRMSPages/FirstInterviewCall")
);
const FirstInterviewResult7 = lazy(
  () => import("../Pages/HRMSPages/FirstInterviewResult")
);
const SecondInterviewCall7 = lazy(
  () => import("../Pages/HRMSPages/SecondInterviewCall")
);
const SecondInterviewResult7 = lazy(
  () => import("../Pages/HRMSPages/SecondInterviewResult")
);
const DemoPresentation7 = lazy(
  () => import("../Pages/HRMSPages/DemoPresentation")
);
const DemoPresentationResult7 = lazy(
  () => import("../Pages/HRMSPages/DemoPresentationResult")
);
const OfferLetter7 = lazy(() => import("../Pages/HRMSPages/OfferLetter"));
const AcceptanceLetter7 = lazy(
  () => import("../Pages/HRMSPages/AcceptanceLetter")
);
const JoiningReport7 = lazy(() => import("../Pages/HRMSPages/JoiningReport"));
const FormB7 = lazy(() => import("../Pages/HRMSPages/FormB"));
const FormC7 = lazy(() => import("../Pages/HRMSPages/FormC"));
const RecruitmentPlaining7 = lazy(
  () => import("../Pages/HRMSPages/RecruitmentPlaining")
);
const RequiredPost7 = lazy(() => import("../Pages/HRMSPages/RequiredPost"));
const Advertisement7 = lazy(() => import("../Pages/HRMSPages/Advertisement"));
const ApplicationForm7 = lazy(
  () => import("../Pages/HRMSPages/ApplicationForm")
);
const PhysicallyReceivedCV7 = lazy(
  () => import("../Pages/HRMSPages/PhysicallyReceivedCV")
);
const InitialScrutiny7 = lazy(
  () => import("../Pages/HRMSPages/InitialScrutiny")
);
const RecruitmentCommittee7 = lazy(
  () => import("../Pages/HRMSPages/RecruitmentCommittee")
);
const InitialScrutinyCommittee7 = lazy(
  () => import("../Pages/HRMSPages/InitialScrutinyCommittee")
);
const InitialScrutinyMarking7 = lazy(
  () => import("../Pages/HRMSPages/InitialScrutinyMarking")
);
const Holiday7 = lazy(() => import("../Pages/HRMSPages/Holiday"));
const InOutEditor7 = lazy(() => import("../Pages/HRMSPages/InOutEditor"));
const InOutEditorMultiDays7 = lazy(
  () => import("../Pages/HRMSPages/InOutEditorMultiDays")
);
const InOutEditorMultiEmployee7 = lazy(
  () => import("../Pages/HRMSPages/InOutEditorMultiEmployee")
);
const EmployeeProfile7 = lazy(
  () => import("../Pages/HRMSPages/EmployeeProfile")
);
const PostingTransfer7 = lazy(
  () => import("../Pages/HRMSPages/PostingTransfer")
);
const EmployeeLeaving7 = lazy(
  () => import("../Pages/HRMSPages/EmployeeLeaving")
);
const TrainingOpportunity7 = lazy(
  () => import("../Pages/HRMSPages/TrainingOpportunity")
);
const TrainingNomination7 = lazy(
  () => import("../Pages/HRMSPages/TrainingNomination")
);
const Complaint7 = lazy(() => import("../Pages/HRMSPages/Complaint"));
const DisciplineCommittee7 = lazy(
  () => import("../Pages/HRMSPages/DisciplineCommittee")
);
const FinalOrder7 = lazy(() => import("../Pages/HRMSPages/FinalOrder"));
const InquiryReport7 = lazy(() => import("../Pages/HRMSPages/InquiryReport"));
const PersonalHearing7 = lazy(
  () => import("../Pages/HRMSPages/PersonalHearing")
);
const Charge7 = lazy(() => import("../Pages/HRMSPages/Charge"));
const Appreciation7 = lazy(() => import("../Pages/HRMSPages/Appreciation"));
const PerformanceEvaluation7 = lazy(
  () => import("../Pages/HRMSPages/PerformanceEvaluation")
);
const LeaveRequest7 = lazy(() => import("../Pages/HRMSPages/LeaveRequest"));
const LeaveAuthorization7 = lazy(
  () => import("../Pages/HRMSPages/LeaveAuthorization")
);
//for facility Department
const Dashboard8 = lazy(() => import("../Pages/FMPages/GM/dashboard"));
const FinanceDashboard = lazy(() => import("../Pages/FinancePages/dashboard"));
const SubContracting8 = lazy(
  () => import("../Pages/FMPages/GM/SubContracting")
);
const ReverseSubContracting8 = lazy(
  () => import("../Pages/FMPages/GM/ReverseSubContracting")
);
const IssuanceOfNOCs8 = lazy(
  () => import("../Pages/FMPages/GM/IssuanceOfNOCs")
);
const IssuanceOfGatePasses8 = lazy(
  () => import("../Pages/FMPages/GM/IssuanceOfGatePasses")
);
const ExtensionOfImportNOC8 = lazy(
  () => import("../Pages/FMPages/GM/ExtensionOfImportNOC")
);
const MachineryEquipmentRentalBasis8 = lazy(
  () => import("../Pages/FMPages/GM/MechineryEquipmentRentalBasis")
);
const RepairOfMachineEquipment8 = lazy(
  () => import("../Pages/FMPages/GM/RepairOfMechineEquipment")
);
const PettyItemsFormTariffArea8 = lazy(
  () => import("../Pages/FMPages/GM/PettyItemsFormTariffArea")
);
const OperatingOfWeighBridge8 = lazy(
  () => import("../Pages/FMPages/GM/OperatingOfWeighBridge")
);
const IssuanceOfGatePassForSample8 = lazy(
  () => import("../Pages/FMPages/GM/IssuanceOfGatePassForSample")
);
const IssuanceOfExitEntryGatePass8 = lazy(
  () => import("../Pages/FMPages/GM/IssuanceOfExitEntryGatePass")
);
const ClearingAndForwordingAgents8 = lazy(
  () => import("../Pages/FMPages/GM/ClearingAndForwordingAgents")
);
const DisposalOf3percentWasteMaterial8 = lazy(
  () => import("../Pages/FMPages/GM/DisposalOf3percentWasteMaterial")
);
const InternalSale8 = lazy(() => import("../Pages/FMPages/GM/InternalSale"));

const Helpdesk8 = lazy(() => import("../Pages/FMPages/GM/Helpdesk"));

const Router = () => {
  return (
    <>
      <Routes>
        <Route path="*" element={<NotFoundPage />} />
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password" element={<ChangePassword />} />
        </Route>

        <Route element={<Protected />}>
          <Route element={<LayoutDashboard />}>
            <Route path="/" element={<DepartmentHome />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/dashboard/pipeline"
              element={<Dashboard view="pipeline" />}
            />
            <Route
              path="/dashboard/approvals"
              element={<Dashboard view="approvals" />}
            />
            <Route
              path="/dashboard/allotment"
              element={<Dashboard view="allotment" />}
            />
            <Route
              path="/dashboard/payments"
              element={<Dashboard view="payments" />}
            />
            <Route
              path="/dashboard/investors"
              element={<Dashboard view="investors" />}
            />
            <Route path="/workflow" element={<Workflow />} />
            <Route path="/Finance/dashboard" element={<FinanceDashboard />} />
            <Route
              path="/Investment-Promotion/Dashboard/investment_promotion_dashboard"
              element={
                <Dashboard menuSubcategory="charts" menuModuleId={19} />
              }
            />
            <Route
              path="/Investment-Promotion/Sidebar_Menus/finance_dashboard"
              element={<FinanceDashboard />}
            />
            <Route
              path="/Investment-Promotion/Sidebar_Menus/Engineering_dashboard"
              element={<Dashboard1 />}
            />
            <Route
              path="/Facility/Dashboard/facility"
              element={<Dashboard8 />}
            />
            <Route
              path="/Investment-Promotion/Sidebar_Menus/facilities_dashboard"
              element={<Navigate to="/Facility/Dashboard/facility" replace />}
            />
            {/* GM Menus start */}
            <Route
              path="/Investment-Promotion/Business/application_info"
              element={<ApplicationInfo />}
            />
            <Route
              path="/Investment-Promotion/Business/approval"
              element={<FinalAgreement />}
            />
            <Route
              path="/Investment-Promotion/Business/Initial_Scrutiny"
              element={<InitialScrutiny />}
            />
            <Route
              path="/Investment-Promotion/Business/call_for_additional_document"
              element={<CallForAdditionalDocument />}
            />
            <Route
              path="/Investment-Promotion/Business/short_coming_correspondence"
              element={<ShortComingCorrespondence />}
            />
            <Route
              path="/Investment-Promotion/Business/general-notice"
              element={<GeneralNoticeCorrespondence />}
            />
            <Route
              path="/Investment-Promotion/Business/provisional_agreement"
              element={<ProvisionalAgreement />}
            />
            <Route
              path="/Investment-Promotion/Business/recommendations"
              element={<Recommendation />}
            />
            <Route
              path="/Investment-Promotion/Business/payments"
              element={<Payments />}
            />
            <Route
              path="/Investment-Promotion/Business/Invoice"
              element={<Invoice />}
            />
            {/* Sidebar Menus - Certified Applications (PHA pattern) */}
            <Route
              path="/Investment-Promotion/Sidebar_Menus/call_for_additional_document"
              element={<AdditionalDocPage />}
            />
            <Route
              path="/Investment-Promotion/Sidebar_Menus/short_coming_correspondence"
              element={<ShortComingPage />}
            />
            <Route
              path="/Investment-Promotion/Sidebar_Menus/general_correspondence"
              element={<GeneralCorrespondencePage />}
            />
            {/* GM Menus end */}
            {/* For Engineering Module(GM) */}
            <Route path="/EM/GM/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/GM/physicalInspection"
              element={<PhysicalInspection1 />}
            />
            <Route path="/EM/GM/finalApproval" element={<FinalApproval1 />} />
            <Route
              path="/EM/GM/possessionOrder"
              element={<PossessionOrder1 />}
            />
            <Route
              path="/EM/GM/siteContructionPlan"
              element={<SiteContructionPlan1 />}
            />
            <Route
              path="/EM/GM/drawingApproval"
              element={<DrawingApproval1 />}
            />
            <Route path="/EM/GM/recommendation" element={<Recommendation1 />} />
            <Route path="/EM/GM/payment" element={<Payment1 />} />
            <Route path="/EM/GM/requestForm" element={<RequestForm1 />} />
            <Route path="/EM/GM/surveillance" element={<Surveillance1 />} />
            <Route path="/EM/GM/electrical" element={<Electrical1 />} />
            <Route path="/EM/GM/wastage" element={<Wastage1 />} />
            <Route path="/EM/GM/auction" element={<Auction1 />} />
            <Route path="/EM/GM/helpdesk" element={<Helpdesk1 />} />

            {/* For Engineering Module(AM) */}
            <Route path="/EM/AM/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/AM/physicalInspection"
              element={<PhysicalInspection2 />}
            />
            <Route path="/EM/AM/finalApproval" element={<FinalApproval2 />} />
            <Route
              path="/EM/AM/possessionOrder"
              element={<PossessionOrder2 />}
            />
            <Route
              path="/EM/AM/siteContructionPlan"
              element={<SiteContructionPlan2 />}
            />
            <Route
              path="/EM/AM/drawingApproval"
              element={<DrawingApproval2 />}
            />
            <Route path="/EM/AM/requestForm" element={<RequestForm2 />} />
            <Route path="/EM/AM/surveillance" element={<Surveillance2 />} />
            <Route path="/EM/AM/electrical" element={<Electrical2 />} />
            <Route path="/EM/AM/wastage" element={<Wastage2 />} />
            <Route path="/EM/AM/auction" element={<Auction2 />} />
            <Route path="/EM/AM/helpdesk" element={<Helpdesk2 />} />

            {/* For Engineering Module(DM) */}
            <Route path="/EM/DM/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/DM/physicalInspection"
              element={<PhysicalInspection3 />}
            />
            <Route path="/EM/DM/finalApproval" element={<FinalApproval3 />} />
            <Route
              path="/EM/DM/possessionOrder"
              element={<PossessionOrder3 />}
            />
            <Route
              path="/EM/DM/siteContructionPlan"
              element={<SiteContructionPlan3 />}
            />
            <Route
              path="/EM/DM/drawingApproval"
              element={<DrawingApproval3 />}
            />
            <Route path="/EM/DM/recommendation" element={<Recommendation3 />} />
            <Route path="/EM/DM/payment" element={<Payment3 />} />
            <Route path="/EM/DM/requestForm" element={<RequestForm3 />} />
            <Route path="/EM/DM/surveillance" element={<Surveillance3 />} />
            <Route path="/EM/DM/electrical" element={<Electrical3 />} />
            <Route path="/EM/DM/wastage" element={<Wastage3 />} />
            <Route path="/EM/DM/auction" element={<Auction3 />} />
            <Route path="/EM/DM/helpdesk" element={<Helpdesk3 />} />

            {/* For Engineering Module(MD) */}
            <Route path="/EM/MD/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/MD/physicalInspection"
              element={<PhysicalInspection4 />}
            />
            <Route path="/EM/MD/finalApproval" element={<FinalApproval4 />} />
            <Route
              path="/EM/MD/possessionOrder"
              element={<PossessionOrder4 />}
            />
            <Route
              path="/EM/MD/siteContructionPlan"
              element={<SiteContructionPlan4 />}
            />
            <Route
              path="/EM/MD/drawingApproval"
              element={<DrawingApproval4 />}
            />
            <Route path="/EM/MD/recommendation" element={<Recommendation4 />} />
            <Route path="/EM/MD/payment" element={<Payment4 />} />
            <Route path="/EM/MD/requestForm" element={<RequestForm4 />} />
            <Route path="/EM/MD/surveillance" element={<Surveillance4 />} />
            <Route path="/EM/MD/electrical" element={<Electrical4 />} />
            <Route path="/EM/MD/wastage" element={<Wastage4 />} />
            <Route path="/EM/MD/auction" element={<Auction4 />} />
            <Route path="/EM/MD/helpdesk" element={<Helpdesk4 />} />

            {/* For Engineering Module(DD) */}
            <Route path="/EM/DD/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/DD/physicalInspection"
              element={<PhysicalInspection5 />}
            />
            <Route path="/EM/DD/finalApproval" element={<FinalApproval5 />} />
            <Route
              path="/EM/DD/possessionOrder"
              element={<PossessionOrder5 />}
            />
            <Route
              path="/EM/DD/siteContructionPlan"
              element={<SiteContructionPlan5 />}
            />
            <Route
              path="/EM/DD/drawingApproval"
              element={<DrawingApproval5 />}
            />
            <Route path="/EM/DD/recommendation" element={<Recommendation5 />} />
            <Route path="/EM/DD/payment" element={<Payment5 />} />
            <Route path="/EM/DD/requestForm" element={<RequestForm5 />} />
            <Route path="/EM/DD/surveillance" element={<Surveillance5 />} />
            <Route path="/EM/DD/electrical" element={<Electrical5 />} />
            <Route path="/EM/DD/wastage" element={<Wastage5 />} />
            <Route path="/EM/DD/auction" element={<Auction5 />} />
            <Route path="/EM/DD/helpdesk" element={<Helpdesk5 />} />

            {/* For Engineering Module(CD) */}
            <Route path="/EM/CD/dashboard" element={<Dashboard1 />} />
            <Route
              path="/EM/CD/physicalInspection"
              element={<PhysicalInspection6 />}
            />
            <Route path="/EM/CD/finalApproval" element={<FinalApproval6 />} />
            <Route
              path="/EM/CD/possessionOrder"
              element={<PossessionOrder6 />}
            />
            <Route
              path="/EM/CD/siteContructionPlan"
              element={<SiteContructionPlan6 />}
            />
            <Route
              path="/EM/CD/drawingApproval"
              element={<DrawingApproval6 />}
            />
            <Route path="/EM/CD/recommendation" element={<Recommendation6 />} />
            <Route path="/EM/CD/payment" element={<Payment6 />} />
            <Route path="/EM/CD/requestForm" element={<RequestForm6 />} />
            <Route path="/EM/CD/surveillance" element={<Surveillance6 />} />
            <Route path="/EM/CD/electrical" element={<Electrical6 />} />
            <Route path="/EM/CD/wastage" element={<Wastage6 />} />
            <Route path="/EM/CD/auction" element={<Auction6 />} />
            <Route path="/EM/CD/helpdesk" element={<HelpdeskPage />} />

            {/* for HRMS Module */}
            <Route path="/HRMS/dashboard" element={<Dashboard7 />} />
            <Route path="/HRMS/department" element={<Department7 />} />
            <Route path="/HRMS/Unit" element={<Unit7 />} />
            <Route path="/HRMS/Designation" element={<Designation7 />} />
            <Route path="/HRMS/HOD" element={<HOD7 />} />
            <Route path="/HRMS/payScale" element={<PayScale7 />} />
            <Route path="/HRMS/SanctionPost" element={<SanctionPost7 />} />
            <Route
              path="/HRMS/JobSpecification"
              element={<JobSpecification7 />}
            />
            <Route path="/HRMS/JobKPI" element={<JobKPI7 />} />
            <Route path="/HRMS/Allowance" element={<Allowance7 />} />
            <Route path="/HRMS/Qualification" element={<Qualification7 />} />
            <Route path="/HRMS/NewsPaper" element={<NewsPaper7 />} />
            <Route path="/HRMS/LetterType" element={<LetterType7 />} />
            <Route path="/HRMS/TrainingType" element={<TrainingType7 />} />
            <Route path="/HRMS/LoanCategory" element={<LoanCategory7 />} />
            <Route
              path="/HRMS/MachineInformation"
              element={<MachineInformation7 />}
            />
            <Route path="/HRMS/InOutCategory" element={<InOutCategory7 />} />
            <Route path="/HRMS/Roster" element={<Roster7 />} />
            <Route path="/HRMS/Nationality" element={<Nationality7 />} />
            <Route path="/HRMS/City" element={<City7 />} />
            <Route path="/HRMS/Domicile" element={<Domicile7 />} />
            <Route
              path="/HRMS/ReasonofLeaving"
              element={<ReasonofLeaving7 />}
            />
            <Route path="/HRMS/Relation" element={<Relation7 />} />
            <Route path="/HRMS/Religion" element={<Religion7 />} />
            <Route
              path="/HRMS/ServiceIndustry"
              element={<ServiceIndustry7 />}
            />
            <Route path="/HRMS/LeavePolicies" element={<LeavePolicies7 />} />
            <Route path="/HRMS/LeaveType" element={<LeaveType7 />} />
            <Route path="/HRMS/Discipline" element={<Discipline7 />} />
            <Route path="/HRMS/Penalty" element={<Penalty7 />} />
            <Route path="/HRMS/LawAndRule" element={<LawAndRule7 />} />
            <Route
              path="/HRMS/FirstInterviewCall"
              element={<FirstInterviewCall7 />}
            />
            <Route
              path="/HRMS/FirstInterviewResult"
              element={<FirstInterviewResult7 />}
            />
            <Route
              path="/HRMS/SecondInterviewCall"
              element={<SecondInterviewCall7 />}
            />
            <Route
              path="/HRMS/SecondInterviewResult"
              element={<SecondInterviewResult7 />}
            />
            <Route
              path="/HRMS/DemoPresentation"
              element={<DemoPresentation7 />}
            />

            <Route
              path="/HRMS/DemoPresentationResult"
              element={<DemoPresentationResult7 />}
            />
            <Route path="/HRMS/OfferLetter" element={<OfferLetter7 />} />

            <Route
              path="/HRMS/AcceptanceLetter"
              element={<AcceptanceLetter7 />}
            />

            <Route path="/HRMS/JoiningReport" element={<JoiningReport7 />} />

            <Route path="/HRMS/FormB" element={<FormB7 />} />

            <Route path="/HRMS/FormC" element={<FormC7 />} />

            <Route
              path="/HRMS/RecruitmentPlaining"
              element={<RecruitmentPlaining7 />}
            />

            <Route path="/HRMS/RequiredPost" element={<RequiredPost7 />} />

            <Route path="/HRMS/Advertisement" element={<Advertisement7 />} />

            <Route
              path="/HRMS/ApplicationForm"
              element={<ApplicationForm7 />}
            />

            <Route
              path="/HRMS/PhysicallyReceivedCV"
              element={<PhysicallyReceivedCV7 />}
            />

            <Route
              path="/HRMS/InitialScrutiny"
              element={<InitialScrutiny7 />}
            />

            <Route
              path="/HRMS/RecruitmentCommittee"
              element={<RecruitmentCommittee7 />}
            />

            <Route
              path="/HRMS/InitialScrutinyCommittee"
              element={<InitialScrutinyCommittee7 />}
            />
            <Route
              path="/HRMS/InitialScrutinyMarking"
              element={<InitialScrutinyMarking7 />}
            />
            <Route path="/HRMS/Holiday" element={<Holiday7 />} />
            <Route path="/HRMS/InOutEditor" element={<InOutEditor7 />} />

            <Route
              path="/HRMS/InOutEditorMultiDays"
              element={<InOutEditorMultiDays7 />}
            />

            <Route
              path="/HRMS/InOutEditorMultiEmployee"
              element={<InOutEditorMultiEmployee7 />}
            />

            <Route
              path="/HRMS/EmployeeProfile"
              element={<EmployeeProfile7 />}
            />

            <Route
              path="/HRMS/PostingTransfer"
              element={<PostingTransfer7 />}
            />

            <Route
              path="/HRMS/EmployeeLeaving"
              element={<EmployeeLeaving7 />}
            />

            <Route
              path="/HRMS/TrainingOpportunity"
              element={<TrainingOpportunity7 />}
            />

            <Route
              path="/HRMS/TrainingNomination"
              element={<TrainingNomination7 />}
            />
            <Route path="/HRMS/Complaint" element={<Complaint7 />} />
            <Route
              path="/HRMS/DisciplineCommittee"
              element={<DisciplineCommittee7 />}
            />
            <Route path="/HRMS/FinalOrder" element={<FinalOrder7 />} />
            <Route path="/HRMS/InquiryReport" element={<InquiryReport7 />} />
            <Route
              path="/HRMS/PersonalHearing"
              element={<PersonalHearing7 />}
            />
            <Route path="/HRMS/Charge" element={<Charge7 />} />
            <Route path="/HRMS/Appreciation" element={<Appreciation7 />} />
            <Route
              path="/HRMS/PerformanceEvaluation"
              element={<PerformanceEvaluation7 />}
            />
            <Route path="/HRMS/LeaveRequest" element={<LeaveRequest7 />} />
            <Route
              path="/HRMS/LeaveAuthorization"
              element={<LeaveAuthorization7 />}
            />

            {/* For Facility Department(GM) */}
            <Route path="/FM/GM/dashboard" element={<Dashboard8 />} />
            <Route
              path="/FM/GM/Sub-Contracting"
              element={<SubContracting8 />}
            />
            <Route
              path="/FM/GM/ReverseSub-Contracting"
              element={<ReverseSubContracting8 />}
            />
            <Route path="/FM/GM/IssuanceOfNOCs" element={<IssuanceOfNOCs8 />} />
            <Route
              path="/FM/GM/IssuanceOfGatePasses"
              element={<IssuanceOfGatePasses8 />}
            />
            <Route
              path="/FM/GM/ExtensionOfImportNOC"
              element={<ExtensionOfImportNOC8 />}
            />
            <Route
              path="/FM/GM/MachineryEquipmentRentalBasis"
              element={<MachineryEquipmentRentalBasis8 />}
            />
            <Route
              path="/FM/GM/RepairOfMachineEquipment"
              element={<RepairOfMachineEquipment8 />}
            />
            <Route
              path="/FM/GM/PettyItemsFromTariffArea"
              element={<PettyItemsFormTariffArea8 />}
            />
            <Route
              path="/FM/GM/OperatingOfWeighBridge"
              element={<OperatingOfWeighBridge8 />}
            />
            <Route
              path="/FM/GM/IssuanceOfGatePassForSample"
              element={<IssuanceOfGatePassForSample8 />}
            />
            <Route
              path="/FM/GM/IssuanceOfExitEntryGatePass"
              element={<IssuanceOfExitEntryGatePass8 />}
            />
            <Route
              path="/FM/GM/ClearingAndForwardingAgents"
              element={<ClearingAndForwordingAgents8 />}
            />
            <Route
              path="/FM/GM/DisposalOf3percentWasteMaterial"
              element={<DisposalOf3percentWasteMaterial8 />}
            />
            <Route path="/FM/GM/InternalSale" element={<InternalSale8 />} />
            <Route path="/FM/GM/Helpdesk" element={<Helpdesk8 />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default Router;
