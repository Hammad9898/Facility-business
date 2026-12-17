import { useState } from "react";
import { Button } from "@mui/material";
import { Add as PlusIcon } from "@mui/icons-material";
import { CERTIFIED_MODULES } from "../../../api/certifiedApplications";
import CertifiedApplicationsPage from "../CertifiedApplications/CertifiedApplicationsPage";
import GeneralCorrespondenceInitiateDialog from "../CertifiedApplications/GeneralCorrespondence/GeneralCorrespondenceInitiateDialog";
import GeneralCorrespondenceActivityDialog from "../CertifiedApplications/GeneralCorrespondence/GeneralCorrespondenceActivityDialog";
import GeneralCorrespondenceCreateModal from "../CertifiedApplications/GeneralCorrespondence/GeneralCorrespondenceCreateModal";
import { isCertifiedGeneralCorrespondenceMenu } from "../CertifiedApplications/certifiedApplicationsUtils";

const GeneralCorrespondence = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <CertifiedApplicationsPage
      module={CERTIFIED_MODULES.generalCorrespondence}
      menuMatcher={isCertifiedGeneralCorrespondenceMenu}
      fallbackTitle="General Correspondence"
      newActivityLabel="New Correspondence"
      InitiateDialog={GeneralCorrespondenceInitiateDialog}
      ActivityDialog={GeneralCorrespondenceActivityDialog}
      CreateModal={GeneralCorrespondenceCreateModal}
      createModalOpen={createModalOpen}
      setCreateModalOpen={setCreateModalOpen}
      showInitiateAction={false}
      showCurrentStage
      preferMatchedMenuId
      pageSubtitle="Manage general correspondence for applications that have exited Application Info"
      headerRightElement={
        <Button
          variant="contained"
          size="small"
          startIcon={<PlusIcon sx={{ fontSize: 15 }} />}
          onClick={() => setCreateModalOpen(true)}
          sx={{
            bgcolor: "#1570EF",
            textTransform: "capitalize",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1849A9" },
          }}
        >
          Create Correspondence
        </Button>
      }
    />
  );
};

export default GeneralCorrespondence;
