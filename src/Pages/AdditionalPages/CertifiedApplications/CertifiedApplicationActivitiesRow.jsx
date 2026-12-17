import PropTypes from "prop-types";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Visibility as EyeIcon } from "@mui/icons-material";
import { useQuery } from "@tanstack/react-query";
import { getCertifiedApplicationActivities } from "../../../api/certifiedApplications";
import {
  formatDateTime,
  getApiErrorMessage,
  getListPayload,
  getRowsFromListPayload,
  statusChipColors,
} from "./certifiedApplicationsUtils";

export default function CertifiedApplicationActivitiesRow({
  module,
  applicationHeaderId,
  menuId,
  onViewActivity,
}) {
  const { data, isFetching, error } = useQuery({
    queryKey: [
      "certified-application-activities",
      module,
      applicationHeaderId,
      menuId,
    ],
    queryFn: () =>
      getCertifiedApplicationActivities(module, applicationHeaderId, {
        pageNo: 1,
        pageSize: 50,
        menuId,
      }),
    enabled: Boolean(applicationHeaderId),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const activities = getRowsFromListPayload(getListPayload(data));

  return (
    <Collapse in timeout="auto" unmountOnExit>
      <Box
        sx={{
          borderLeft: "3px solid #1570EF",
          bgcolor: "#F8FAFC",
          px: { xs: 2, sm: 3 },
          py: 2,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            display: "block",
            color: "#1570EF",
            fontWeight: 800,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            mb: 1,
          }}
        >
          Activities
        </Typography>

        {isFetching ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
            <CircularProgress size={22} sx={{ color: "#1570EF" }} />
          </Box>
        ) : error ? (
          <Typography variant="body2" sx={{ color: "#B42318" }}>
            {getApiErrorMessage(error, "Unable to load activities.")}
          </Typography>
        ) : activities.length ? (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Activity ID</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Created</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Updated</TableCell>
                <TableCell sx={{ fontWeight: 700 }} />
              </TableRow>
            </TableHead>
            <TableBody>
              {activities.map((activity) => {
                const activityId =
                  activity.activityId ?? activity.id;
                return (
                  <TableRow key={activityId}>
                    <TableCell>{activityId}</TableCell>
                    <TableCell>
                      <Chip
                        label={activity.status || "--"}
                        size="small"
                        sx={{ fontWeight: 700, ...statusChipColors(activity.status) }}
                      />
                    </TableCell>
                    <TableCell>
                      {formatDateTime(activity.createdAt || activity.createdDate)}
                    </TableCell>
                    <TableCell>
                      {formatDateTime(activity.updatedAt || activity.updatedDate)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="text"
                        startIcon={<EyeIcon sx={{ fontSize: 14 }} />}
                        onClick={() => onViewActivity(activityId)}
                        sx={{ color: "#1570EF", fontWeight: 700 }}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <Typography variant="body2" sx={{ color: "#667085" }}>
            No activities initiated for this application yet.
          </Typography>
        )}
      </Box>
    </Collapse>
  );
}

CertifiedApplicationActivitiesRow.propTypes = {
  module: PropTypes.string.isRequired,
  applicationHeaderId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  menuId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onViewActivity: PropTypes.func.isRequired,
};
