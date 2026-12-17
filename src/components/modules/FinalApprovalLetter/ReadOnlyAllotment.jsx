import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useMemo } from "react";
import { getApplicationAllotments } from "../../../api/dashboard/allotment";
import { resolvePayloadData } from "../../../helper/encryptPayload";

const ALLOTMENT_MENU_ID = 660;

const formatDate = (value) => {
  if (!value) return "-";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : parsed.toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

export default function ReadOnlyAllotment({ applicationId, enabled = false }) {
  const { data, isFetching, isError, error } = useQuery({
    queryKey: [
      "application-allotments",
      { applicationId, menuId: ALLOTMENT_MENU_ID },
    ],
    queryFn: getApplicationAllotments,
    enabled: enabled && applicationId != null,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const allotments = useMemo(() => {
    const payload = data ? resolvePayloadData(data.data) : [];
    if (Array.isArray(payload)) return payload;
    return payload?.items || payload?.allotments || [];
  }, [data]);

  if (isFetching) {
    return (
      <Box className="final-letter-loading">
        <CircularProgress />
      </Box>
    );
  }
  if (isError) {
    return (
      <Alert severity="error">
        {error?.response?.data?.message || "Unable to load allotment details."}
      </Alert>
    );
  }
  if (!allotments.length) {
    return <Alert severity="info">No allotment details are available.</Alert>;
  }

  return (
    <Box className="final-previous-stage">
      <Typography variant="h6" fontWeight={700}>
        Allotment Details
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Approved allotment information is view-only at this stage.
      </Typography>

      <Box className="final-previous-stage__list">
        {allotments.map((allotment, allotmentIndex) => {
          const plots = Array.isArray(allotment.plots)
            ? allotment.plots
                .map((plot) => plot.plotNo || plot.name)
                .filter(Boolean)
                .join(", ")
            : allotment.plotNumbers || "-";
          const fields = [
            ["Phase", allotment.phaseName || allotment.phase?.name],
            ["Sector", allotment.sectorName || allotment.sector?.name],
            ["Plot(s)", plots],
            ["Area (m²)", allotment.area],
            ["Purpose", allotment.purpose],
            ["Constructed", allotment.isConstructed ? "Yes" : "No"],
            ["Lease From", formatDate(allotment.leaseFrom)],
            ["Lease To", formatDate(allotment.leaseTo)],
          ];

          return (
            <Box
              className="final-previous-stage__card"
              key={allotment.allotmentId || allotmentIndex}
            >
              {allotments.length > 1 && (
                <Typography fontWeight={700}>
                  Allotment {allotmentIndex + 1}
                </Typography>
              )}
              <Box className="final-previous-stage__grid">
                {fields.map(([label, value]) => (
                  <Box className="final-previous-stage__field" key={label}>
                    <Typography variant="caption" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography fontWeight={600}>
                      {value === null || value === undefined || value === ""
                        ? "-"
                        : String(value)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

ReadOnlyAllotment.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  enabled: PropTypes.bool,
};
