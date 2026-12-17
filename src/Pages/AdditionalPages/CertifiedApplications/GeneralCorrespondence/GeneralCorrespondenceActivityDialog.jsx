import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import CertifiedActivityDialog from "../CertifiedActivityDialog";
import GeneralCorrespondenceActionForm from "./GeneralCorrespondenceActionForm";
import {
  formatDate,
  htmlToPlainText,
} from "../certifiedApplicationsUtils";

const renderFields = (activity) => (
  <Box sx={{ display: "grid", gap: 1.5 }}>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "160px 1fr" },
        gap: { xs: 0.5, sm: 2 },
        border: "1px solid #EAECF0",
        borderRadius: "10px",
        bgcolor: "#FCFCFD",
        p: 2,
      }}
    >
      <Typography variant="body2" sx={{ color: "#667085", fontWeight: 600 }}>
        Due Date
      </Typography>
      <Typography variant="body2" sx={{ color: "#101828", fontWeight: 600 }}>
        {formatDate(activity?.dueDate)}
      </Typography>
      <Typography variant="body2" sx={{ color: "#667085", fontWeight: 600 }}>
        Subject
      </Typography>
      <Typography variant="body2" sx={{ color: "#344054" }}>
        {activity?.subject || "--"}
      </Typography>
      {!activity?.letter && (
        <>
          <Typography variant="body2" sx={{ color: "#667085", fontWeight: 600 }}>
            Message
          </Typography>
          <Typography variant="body2" sx={{ color: "#344054", whiteSpace: "pre-wrap" }}>
            {htmlToPlainText(activity?.body || activity?.noticeText) || "--"}
          </Typography>
        </>
      )}
    </Box>
    {activity?.responseRemarks && (
      <Typography variant="body2" sx={{ color: "#344054" }}>
        <strong>Applicant Response:</strong>{" "}
        {htmlToPlainText(activity.responseRemarks)}
      </Typography>
    )}
  </Box>
);

export default function GeneralCorrespondenceActivityDialog({
  open,
  onClose,
  module,
  activityId,
  menuId,
}) {
  return (
    <CertifiedActivityDialog
      open={open}
      onClose={onClose}
      module={module}
      activityId={activityId}
      menuId={menuId}
      title="General Correspondence"
      letterTitle="General Correspondence Letter"
      showOfficialLetter
      renderFields={renderFields}
      renderActions={({ activity, menuId: dialogMenuId, onRefetch, onDone }) => (
        <GeneralCorrespondenceActionForm
          activity={activity}
          menuId={dialogMenuId}
          onRefetch={onRefetch}
          onDone={onDone}
        />
      )}
    />
  );
}

GeneralCorrespondenceActivityDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  module: PropTypes.string,
  activityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
