import { useState } from "react";
import { Button } from "@mui/material";
import { Add as PlusIcon } from "@mui/icons-material";
import { CERTIFIED_MODULES } from "../../../api/certifiedApplications";
import CertifiedApplicationsPage from "../CertifiedApplications/CertifiedApplicationsPage";
import AdditionalDocInitiateDialog from "../CertifiedApplications/AdditionalDoc/AdditionalDocInitiateDialog";
import AdditionalDocActivityDialog from "../CertifiedApplications/AdditionalDoc/AdditionalDocActivityDialog";
import AdditionalDocCreateModal from "../CertifiedApplications/AdditionalDoc/AdditionalDocCreateModal";
import { isCertifiedAdditionalDocMenu } from "../CertifiedApplications/certifiedApplicationsUtils";

const AdditionalDoc = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <CertifiedApplicationsPage
      module={CERTIFIED_MODULES.additionalDocuments}
      menuMatcher={isCertifiedAdditionalDocMenu}
      fallbackTitle="Call for Additional Document"
      newActivityLabel="New Request"
      InitiateDialog={AdditionalDocInitiateDialog}
      ActivityDialog={AdditionalDocActivityDialog}
      CreateModal={AdditionalDocCreateModal}
      createModalOpen={createModalOpen}
      setCreateModalOpen={setCreateModalOpen}
      showInitiateAction={false}
      showCurrentStage
      preferMatchedMenuId
      pageSubtitle="Manage document requests for applications that have exited Application Info"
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
          Create Doc Request
        </Button>
      }
    />
  );
};

export default AdditionalDoc;
