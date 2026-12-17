import PropTypes from "prop-types";
import { Box, Typography } from "@mui/material";
import CertifiedActivityDialog from "../CertifiedActivityDialog";
import AdditionalDocActionForm from "./AdditionalDocActionForm";
import {
  formatDate,
  htmlToPlainText,
} from "../certifiedApplicationsUtils";

const renderFields = (activity) => {
  const requestedDocuments =
    activity?.requestedDocuments || activity?.requestDocuments || [];

  return (
  <Box sx={{ display: "grid", gap: 1.5 }}>
    <Typography variant="body2" sx={{ color: "#344054" }}>
      <strong>Due Date:</strong> {formatDate(activity?.dueDate)}
    </Typography>
    {activity?.requestText && (
      <Typography variant="body2" sx={{ color: "#344054" }}>
        <strong>Request:</strong> {htmlToPlainText(activity.requestText)}
      </Typography>
    )}
    {requestedDocuments.length > 0 && (
      <Box sx={{ border: "1px solid #EAECF0", borderRadius: 2, p: 2 }}>
        <Typography sx={{ fontWeight: 700, mb: 1 }}>Requested Document List</Typography>
        {requestedDocuments.map((document, index) => (
          <Box key={document.id ?? document.documentTypeId ?? index} sx={{ mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {index + 1}. {document.documentTypeName || document.documentType || "Document"}
            </Typography>
            <Typography variant="caption" sx={{ color: "#667085" }}>
              {document.documentName || document.clarification || "--"}
            </Typography>
          </Box>
        ))}
      </Box>
    )}
    {activity?.responseRemarks && (
      <Typography variant="body2" sx={{ color: "#344054" }}>
        <strong>Applicant Response:</strong>{" "}
        {htmlToPlainText(activity.responseRemarks)}
      </Typography>
    )}
  </Box>
  );
};

export default function AdditionalDocActivityDialog({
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
      title="Additional Document Request"
      letterTitle="Additional Documents Letter"
      showOfficialLetter
      renderFields={renderFields}
      renderActions={({ activity, menuId: dialogMenuId, onRefetch, onDone }) => (
        <AdditionalDocActionForm
          activity={activity}
          menuId={dialogMenuId}
          onRefetch={onRefetch}
          onDone={onDone}
        />
      )}
    />
  );
}

AdditionalDocActivityDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  module: PropTypes.string,
  activityId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
