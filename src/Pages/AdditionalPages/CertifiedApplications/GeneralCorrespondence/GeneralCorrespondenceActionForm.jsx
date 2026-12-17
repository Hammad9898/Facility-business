import PropTypes from "prop-types";
import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { reviewCertifiedGeneralCorrespondenceActivity } from "../../../../api/certifiedApplications";
import { getApiErrorMessage } from "../certifiedApplicationsUtils";

const decisionOptions = [
  { value: "Closed", label: "Close Correspondence (Accept Response)" },
  { value: "CorrectionRequested", label: "Request Correction" },
];

export default function GeneralCorrespondenceActionForm({
  activity,
  menuId,
  onRefetch,
  onDone,
}) {
  const queryClient = useQueryClient();
  const notifications = useNotifications();
  const [decision, setDecision] = useState("Closed");
  const [remarks, setRemarks] = useState("");

  const { mutate: submitReview, isPending } = useMutation({
    mutationFn: (payload) =>
      reviewCertifiedGeneralCorrespondenceActivity(
        activity?.activityId ?? activity?.id,
        payload,
      ),
    onSuccess: () => {
      notifications.show("Review submitted.", { severity: "success" });
      queryClient.invalidateQueries({ queryKey: ["certified-applications"] });
      queryClient.invalidateQueries({
        queryKey: ["certified-application-activities"],
      });
      onRefetch?.();
      onDone?.();
    },
    onError: (error) => {
      notifications.show(getApiErrorMessage(error, "Unable to submit review."), {
        severity: "error",
      });
    },
  });

  if (activity?.status !== "ResponseSubmitted") {
    return (
      <Alert severity="info">
        Review becomes available once the applicant submits their response.
      </Alert>
    );
  }

  return (

    <></>
    // <Box sx={{ display: "grid", gap: 1.5 }}>
    //   <Typography sx={{ fontWeight: 700, color: "#101828" }}>
    //     Staff Review
    //   </Typography>
    //   <TextField
    //     select
    //     label="Decision"
    //     value={decision}
    //     onChange={(event) => setDecision(event.target.value)}
    //   >
    //     {decisionOptions.map((option) => (
    //       <MenuItem key={option.value} value={option.value}>
    //         {option.label}
    //       </MenuItem>
    //     ))}
    //   </TextField>
    //   <TextField
    //     label="Remarks"
    //     multiline
    //     minRows={2}
    //     value={remarks}
    //     onChange={(event) => setRemarks(event.target.value)}
    //   />
    //   <Button
    //     variant="contained"
    //     disabled={isPending}
    //     onClick={() =>
    //       submitReview({
    //         menuId,
    //         version: activity?.version,
    //         remarks,
    //         decision,
    //       })
    //     }
    //     sx={{
    //       justifySelf: "flex-start",
    //       bgcolor: "#1570EF",
    //       "&:hover": { bgcolor: "#1849A9" },
    //     }}
    //   >
    //     {isPending ? "Submitting..." : "Submit Review"}
    //   </Button>
    // </Box>
  );
}

GeneralCorrespondenceActionForm.propTypes = {
  activity: PropTypes.object,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onRefetch: PropTypes.func,
  onDone: PropTypes.func,
};
