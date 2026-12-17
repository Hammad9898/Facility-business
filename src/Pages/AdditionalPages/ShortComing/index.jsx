import { useState } from "react";
import { Button } from "@mui/material";
import { Add as PlusIcon } from "@mui/icons-material";
import { CERTIFIED_MODULES } from "../../../api/certifiedApplications";
import CertifiedApplicationsPage from "../CertifiedApplications/CertifiedApplicationsPage";
import ShortComingInitiateDialog from "../CertifiedApplications/ShortComing/ShortComingInitiateDialog";
import ShortComingActivityDialog from "../CertifiedApplications/ShortComing/ShortComingActivityDialog";
import ShortComingCreateModal from "../CertifiedApplications/ShortComing/ShortComingCreateModal";
import { isCertifiedShortComingMenu } from "../CertifiedApplications/certifiedApplicationsUtils";

const ShortComing = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  return (
    <CertifiedApplicationsPage
      module={CERTIFIED_MODULES.shortComing}
      menuMatcher={isCertifiedShortComingMenu}
      fallbackTitle="Short Coming Correspondence"
      newActivityLabel="New Notice"
      InitiateDialog={ShortComingInitiateDialog}
      ActivityDialog={ShortComingActivityDialog}
      CreateModal={ShortComingCreateModal}
      createModalOpen={createModalOpen}
      setCreateModalOpen={setCreateModalOpen}
      showInitiateAction={false}
      showCurrentStage
      preferMatchedMenuId
      pageSubtitle="Manage shortcomings for applications that have exited Application Info"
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
          Create Shortcoming
        </Button>
      }
    />
  );
};

export default ShortComing;
